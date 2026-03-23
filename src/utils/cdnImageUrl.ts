export type CdnImageSize = 200 | 500 | 1280;

export function cdnImageUrl(imagePath: string, size: CdnImageSize = 200): string {
  const path = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
  return `https://cdn.thesimpsonsapi.com/${size}${path}`;
}
