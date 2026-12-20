import Image from "next/image";

/**
 * Every capture of a product, flat and uncropped: the first large, the rest
 * side by side. Sizes stay well inside what the files can show sharply.
 */
export default function Screens({ name, shots }: { name: string; shots: { src: string; label: string }[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-6">
      {shots.map((s, i) => (
        <figure key={s.src} className={i === 0 ? "md:col-span-2" : ""}>
          <a href={s.src} target="_blank" rel="noreferrer" className="screen">
            <Image
              src={s.src}
              alt={`${name}: ${s.label}. Opens full size.`}
              width={1440}
              height={900}
              quality={90}
              sizes={i === 0 ? "(min-width: 1520px) 820px, (min-width: 1024px) 56vw, 100vw" : "(min-width: 1520px) 400px, (min-width: 768px) 30vw, 100vw"}
              className="h-auto w-full"
            />
          </a>
          <figcaption className="meta mt-3">{s.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
