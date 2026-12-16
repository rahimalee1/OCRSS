import { PHOTOS } from "@/lib/photos";

interface PhotoProps {
  /** A name from PHOTOS, a /photos/... path, or any URL the client uploaded. */
  src: string;
  /** Omit for local photos to use their stored description. Pass "" when decorative. */
  alt?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  focus?: string;
  /** Serve only the smallest file. */
  thumb?: boolean;
}

const REMOTE_WIDTHS = [480, 640, 800, 1200, 1800];
const CLOUDINARY = "/image/upload/";

/** One responsive image for local photos and for anything uploaded through the admin. */
export default function Photo({ src, alt, sizes = "100vw", priority, className, focus, thumb }: PhotoProps) {
  const name = src.match(/^\/photos\/([a-z]+)-\d+\.webp$/)?.[1] ?? src;
  const local = PHOTOS[name];
  let url = src;
  let srcSet: string | undefined;
  let position = focus;

  if (local) {
    url = `/photos/${name}-${local.widths.find((w) => w >= 800)}.webp`;
    srcSet = local.widths.map((w) => `/photos/${name}-${w}.webp ${w}w`).join(", ");
    if (thumb) {
      url = `/photos/${name}-480.webp`;
      srcSet = undefined;
    }
    position ??= local.focus;
  } else if (src.includes("res.cloudinary.com") && src.includes(CLOUDINARY)) {
    const at = (w: number) => src.replace(CLOUDINARY, `${CLOUDINARY}f_auto,q_auto:eco,c_limit,w_${w}/`);
    url = at(800);
    srcSet = REMOTE_WIDTHS.map((w) => `${at(w)} ${w}w`).join(", ");
  }

  // The browser replaces this with the real shape; it only reserves space before the file arrives.
  const size = local ? { width: local.w, height: local.h } : { width: 1200, height: 1500 };

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt ?? local?.alt ?? ""}
      {...size}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "low"}
      decoding={priority ? "sync" : "async"}
      className={className ? `photo ${className}` : "photo"}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
