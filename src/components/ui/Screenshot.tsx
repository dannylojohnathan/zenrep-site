import Image from "next/image";

type ScreenshotProps = {
  name: string;
  alt: string;
  className?: string;
  eager?: boolean;
};

export function Screenshot({ name, alt, className = "", eager = false }: ScreenshotProps) {
  return (
    <Image
      src={`/telas/${name}.webp`}
      alt={alt}
      width={640}
      height={1385}
      sizes="(max-width: 860px) 75vw, 340px"
      loading={eager ? "eager" : "lazy"}
      className={`ph ${className}`}
    />
  );
}
