import { useCallback, useReducer } from 'react';
import type { PostDoc } from '../types/editor';
import type { Slide, CarouselJSON } from '../types/carousel';

// Reducer com undo/redo baseado em snapshots do documento inteiro.

const HISTORY_LIMIT = 30;

interface State {
  past: PostDoc[];
  present: PostDoc;
  future: PostDoc[];
  activeSlideIndex: number;
}

type Action =
  | { type: 'commit'; doc: PostDoc }
  | { type: 'setActiveSlide'; index: number }
  | { type: 'undo' }
  | { type: 'redo' }
  | { type: 'reset'; doc: PostDoc };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'commit': {
      if (action.doc === state.present) return state;
      const past = [...state.past, state.present].slice(-HISTORY_LIMIT);
      return { ...state, past, present: action.doc, future: [] };
    }
    case 'setActiveSlide':
      return { ...state, activeSlideIndex: action.index };
    case 'undo': {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      const past = state.past.slice(0, -1);
      return { ...state, past, present: previous, future: [state.present, ...state.future] };
    }
    case 'redo': {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      const future = state.future.slice(1);
      return { ...state, past: [...state.past, state.present], present: next, future };
    }
    case 'reset':
      return {
        past: [],
        present: action.doc,
        future: [],
        activeSlideIndex: 0,
      };
  }
}

export function useEditorState(initialDoc: PostDoc) {
  const [state, dispatch] = useReducer(reducer, {
    past: [],
    present: initialDoc,
    future: [],
    activeSlideIndex: 0,
  });

  const activeSlide = state.present.data.slides[state.activeSlideIndex] ?? state.present.data.slides[0];

  const updateSlide = useCallback((index: number, patch: Partial<Slide>) => {
    const slides = [...state.present.data.slides];
    slides[index] = { ...slides[index], ...patch };
    const data: CarouselJSON = { ...state.present.data, slides };
    dispatch({ type: 'commit', doc: { ...state.present, data } });
  }, [state.present]);

  const updateData = useCallback((patch: Partial<CarouselJSON>) => {
    dispatch({ type: 'commit', doc: { ...state.present, data: { ...state.present.data, ...patch } } });
  }, [state.present]);

  const addSlideAfter = useCallback((index: number) => {
    const slides = [...state.present.data.slides];
    const base = slides[index] ?? slides[slides.length - 1];
    const clone: Slide = { ...base, headline: 'Novo slide' };
    slides.splice(index + 1, 0, clone);
    dispatch({ type: 'commit', doc: { ...state.present, data: { ...state.present.data, slides } } });
    dispatch({ type: 'setActiveSlide', index: index + 1 });
  }, [state.present]);

  const removeSlide = useCallback((index: number) => {
    if (state.present.data.slides.length <= 1) return;
    const slides = state.present.data.slides.filter((_, i) => i !== index);
    dispatch({ type: 'commit', doc: { ...state.present, data: { ...state.present.data, slides } } });
    if (state.activeSlideIndex >= slides.length) {
      dispatch({ type: 'setActiveSlide', index: slides.length - 1 });
    }
  }, [state.present, state.activeSlideIndex]);

  const moveSlide = useCallback((from: number, to: number) => {
    const slides = [...state.present.data.slides];
    const [item] = slides.splice(from, 1);
    slides.splice(to, 0, item);
    dispatch({ type: 'commit', doc: { ...state.present, data: { ...state.present.data, slides } } });
    dispatch({ type: 'setActiveSlide', index: to });
  }, [state.present]);

  return {
    doc: state.present,
    activeSlide,
    activeSlideIndex: state.activeSlideIndex,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    updateSlide,
    updateData,
    addSlideAfter,
    removeSlide,
    moveSlide,
    setActiveSlide: (i: number) => dispatch({ type: 'setActiveSlide', index: i }),
    undo: () => dispatch({ type: 'undo' }),
    redo: () => dispatch({ type: 'redo' }),
    reset: (doc: PostDoc) => dispatch({ type: 'reset', doc }),
  };
}
