// Reduz a imagem no próprio aparelho: fica leve e sai sem os dados de localização da câmera.
export async function reduzir(arquivo: File): Promise<Blob> {
  const img = await createImageBitmap(arquivo, { imageOrientation: 'from-image' });
  const k = Math.min(1, 1600 / Math.max(img.width, img.height));
  const tela = document.createElement('canvas');
  tela.width = Math.round(img.width * k); tela.height = Math.round(img.height * k);
  tela.getContext('2d')!.drawImage(img, 0, 0, tela.width, tela.height);
  return new Promise((ok, falha) => tela.toBlob((b) => (b ? ok(b) : falha(new Error('foto'))), 'image/jpeg', 0.85));
}
