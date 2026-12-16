import { ImageWithFallback } from "@/components/figma/ImageWithFallback";

export function PageHero({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden px-4 py-32">
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="/Finish.JPG"
          alt={title}
          className="h-full w-full object-cover object-[center_30%]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center text-white">
        <h1
          className="mb-6 text-5xl sm:text-6xl [text-shadow:0_2px_18px_rgba(0,0,0,0.45)]"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {title}
        </h1>
        {subtitle ? (
          <p className="text-xl text-white sm:text-2xl [text-shadow:0_2px_14px_rgba(0,0,0,0.4)]">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
