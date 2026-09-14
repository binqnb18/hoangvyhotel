/**
 * Pre-generated blur placeholders for progressive image loading.
 * Local images use a warm-toned pixelated base64 thumbnail.
 * External images use a generic shimmer SVG.
 */

// Generic warm shimmer for external/unknown images
export const SHIMMER_BLUR =
  'data:image/svg+xml;base64,' +
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="8" height="6">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#c9a84c" stop-opacity="0.25"/>
          <stop offset="50%" stop-color="#8b6914" stop-opacity="0.15"/>
          <stop offset="100%" stop-color="#c9a84c" stop-opacity="0.25"/>
        </linearGradient>
      </defs>
      <rect width="8" height="6" fill="url(#g)"/>
    </svg>`
  ).toString('base64');

// Warm beige/brown blur for hotel room images (local assets)
export const ROOM_BLUR =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAGCAYAAAD+Bd/7AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAb0lEQVQI12P4z8BQDwAEhgF/gv8AAAAASUVORK5CYII=';

// Warm dark blur for hero/exterior images
export const HERO_BLUR =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAGCAYAAAD+Bd/7AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAZklEQVQI12P4z8BQDwAEhgF/gv8AAAAASUVORK5CYII=';

// Map local image paths to their blur placeholders
export const imageBlurMap: Record<string, string> = {
  '/assets/images/mat-tien-1774158540462.jpg': HERO_BLUR,
  '/assets/images/phong-don-1774158997235.jpg': ROOM_BLUR,
  '/assets/images/phong_doi-1774159293332.jpg': ROOM_BLUR,
  '/assets/images/z7608273685362_76f45ce1a070fa38d9a15e7c2bc22bd3-1774159434554.jpg': ROOM_BLUR,
  '/assets/images/ti-vi-noi_that-1774159547780.jpg': ROOM_BLUR,
  '/assets/images/phong-thuc-te-doi-nho-1.png': ROOM_BLUR,
  '/assets/images/phong-thuc-te-doi-nho-2.png': ROOM_BLUR,
  '/assets/images/phong-thuc-te-doi-nho-3.png': ROOM_BLUR,
  '/assets/images/phong-thuc-te-doi-nho-4.png': ROOM_BLUR,
  '/assets/images/phong-thuc-te-doi-lon-1.png': ROOM_BLUR,
  '/assets/images/phong-thuc-te-doi-lon-2.png': ROOM_BLUR,
  '/assets/images/phong-thuc-te-don-1.png': ROOM_BLUR,
  '/assets/images/phong-thuc-te-noi-that-1.png': ROOM_BLUR,
};

/**
 * Returns the appropriate blurDataURL for a given image src.
 * Falls back to SHIMMER_BLUR for external URLs.
 */
export function getBlurDataURL(src: string): string {
  return imageBlurMap[src] ?? SHIMMER_BLUR;
}
