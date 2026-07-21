import { toPng } from 'html-to-image';

// Exporta um elemento renderizado do slide como PNG 1080×1350.
// Espera que o node esteja no DOM em escala 1 (sem transform), ou passa scale.

export async function exportSlideAsPng(
  node: HTMLElement,
  filename: string
): Promise<void> {
  const dataUrl = await toPng(node, {
    cacheBust: true,
    pixelRatio: 1,
    canvasWidth: 1080,
    canvasHeight: 1350,
    style: {
      transform: 'none',
    },
  });
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  a.click();
}

export async function exportPostAsZip(
  nodes: HTMLElement[],
  postName: string
): Promise<void> {
  // Sem lib de zip pra economizar peso — baixa slide-por-slide.
  for (let i = 0; i < nodes.length; i++) {
    await exportSlideAsPng(nodes[i], `${postName}-slide-${String(i + 1).padStart(2, '0')}.png`);
    // Pequena pausa entre downloads pra o browser não engasgar
    await new Promise((r) => setTimeout(r, 300));
  }
}
