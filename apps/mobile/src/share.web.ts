import type { RefObject } from 'react';

export const download = typeof navigator === 'undefined' || !navigator.share ||
  !navigator.canShare?.({ files: [new File([], 'workout.png', { type: 'image/png' })] });

export function confirmDelete(remove: () => void) {
  if (window.confirm('Delete all workout prints from this device?')) remove();
}

export async function sharePrint(canvas: RefObject<HTMLElement | null>, name: string) {
  const element = canvas.current;
  if (!element) return;
  const { default: render } = await import('html2canvas-pro');
  const image = await render(element, { scale: 2, logging: false, useCORS: true });
  const blob = await new Promise<Blob | null>(resolve => image.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('PNG export failed');
  const file = new File([blob], 'layover-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.png', { type: 'image/png' });
  if (!download && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return;
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
    }
  }
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
