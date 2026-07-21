import type { CarouselJSON } from './carousel';

// PostDoc = wrapper editável de um carrossel completo. Usa o mesmo formato Slide
// que o Gerador/CarouselPreview — assim o editor tem fidelidade visual 100%.

export interface PostDoc {
  id: string;
  tema: string;
  tipo?: string;
  data: CarouselJSON;
  createdAt: string;
  updatedAt: string;
}
