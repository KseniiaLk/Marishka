import { ImageWithFallback } from "@/components/figma/ImageWithFallback";

export function PageHero({
  title,
  subtitle,
  titlePlacement = "center",
}: {
  title: string;
  subtitle?: string;
  titlePlacement?: "center" | "bottom";
}) {
  const isBottom = titlePlacement === "bottom";

  return (
    <section
      className={`relative flex overflow-hidden px-4 ${
        isBottom
          ? "min-h-[28rem] items-end py-10 sm:min-h-[32rem] sm:py-12"
          : "items-center py-32"
      }`}
    >
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="/Finish.JPG"
          alt={title}
          className="h-full w-full object-cover object-[center_30%]"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-4xl text-center text-white">
        <h1
          className={`break-words px-1 text-4xl sm:text-5xl md:text-6xl [text-shadow:0_2px_18px_rgba(0,0,0,0.45)] ${
            subtitle ? "mb-6" : ""
          }`}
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
