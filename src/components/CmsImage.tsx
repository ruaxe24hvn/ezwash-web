import Image from "next/image";

interface CmsImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  preload?: boolean;
  priority?: boolean;
  fetchPriority?: "high" | "low" | "auto";
  className?: string;
}

function canUseNextImage(src: string): boolean {
  if (!src) return false;
  if (src.startsWith("/api/media/")) return false;
  if (src.startsWith("/")) return true;
  return src.startsWith("https://res.cloudinary.com/");
}

function normalizeImageSrc(src: string): string {
  if (!src.startsWith("https://res.cloudinary.com/")) {
    return src;
  }
  try {
    return decodeURI(src);
  } catch {
    return src;
  }
}

export default function CmsImage({
  src,
  alt,
  fill = false,
  width,
  height,
  sizes,
  preload,
  priority,
  fetchPriority,
  className = "",
}: CmsImageProps) {
  const normalizedSrc = normalizeImageSrc(src);

  if (canUseNextImage(normalizedSrc)) {
    return (
      <Image
        src={normalizedSrc}
        alt={alt}
        fill={fill}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        sizes={sizes}
        preload={preload}
        priority={priority}
        fetchPriority={fetchPriority}
        className={className}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      loading={priority || preload ? "eager" : "lazy"}
      fetchPriority={fetchPriority}
      decoding="async"
      className={
        fill
          ? `absolute inset-0 h-full w-full ${className}`.trim()
          : className
      }
    />
  );
}
