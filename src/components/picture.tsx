import { img, sizesFor, type Photo } from '@/content/practice';

/** <picture> mit AVIF, WebP und JPEG-Fallback in zwei Breiten. */
export function Picture({ photo, sizes, className = '', eager = false, alt }: { photo: Photo; sizes: string; className?: string; eager?: boolean; alt?: string }) {
  const [s, l] = sizesFor(photo);
  const set = (ext: string) => `${img(`${photo.name}-${s}.${ext}`)} ${s}w, ${img(`${photo.name}-${l}.${ext}`)} ${l}w`;
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={img(`${photo.name}-${s}.jpg`)}
        srcSet={set('jpg')}
        sizes={sizes}
        alt={alt ?? photo.alt}
        width={photo.w}
        height={photo.h}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
