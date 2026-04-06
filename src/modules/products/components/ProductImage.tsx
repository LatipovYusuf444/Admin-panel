type ProductImageProps = {
  src: string
  alt: string
}

export function ProductImage({ src, alt }: ProductImageProps) {
  return <img src={src} alt={alt} className="h-11 w-11 rounded-2xl border border-[#e5ddd2] object-cover shadow-sm" />
}
