import Image, { type StaticImageData } from 'next/image'

export function Figure({
  src,
  alt,
  caption,
}: {
  src: StaticImageData | string
  alt: string
  caption?: string
}) {
  const image =
    typeof src === 'string' ? (
      // Remote or absolute images: no intrinsic size known at build time.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt} className="h-auto w-full rounded-xl" />
    ) : (
      <Image
        src={src}
        alt={alt}
        placeholder="blur"
        sizes="(max-width: 760px) 100vw, 700px"
        className="h-auto w-full rounded-xl"
      />
    )
  return (
    <figure className="my-10">
      {image}
      {caption && <figcaption className="text-muted mt-3 text-sm">{caption}</figcaption>}
    </figure>
  )
}
