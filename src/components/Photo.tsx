/* eslint-disable @next/next/no-img-element -- le foto sono già WebP in più misure (scripts/foto-web.mjs) */
import type { Foto } from "@/content/types";

type Props = {
  foto: Foto;
  sizes: string;
  className?: string;
  priority?: boolean;
  style?: React.CSSProperties;
};

export function Photo({ foto, sizes, className = "ph", priority, style }: Props) {
  return (
    <img
      src={foto.src}
      srcSet={foto.srcSet}
      sizes={foto.srcSet ? sizes : undefined}
      alt={foto.alt}
      width={foto.width}
      height={foto.height}
      className={className}
      style={style}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
