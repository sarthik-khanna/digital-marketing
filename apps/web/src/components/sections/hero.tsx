import Image from "next/image";
import { ArrowLink } from "@/components/arrow-link";
import { CanvasText } from "@/components/ui/canvas-text";
import { hero } from "@/lib/content";
import { photos } from "@/lib/images";

// The *starred* phrase in the headline gets the Aceternity canvas-text effect:
// orange letters with lighter lines waving through them.
const [before, accent, after] = hero.headline.split("*");
const lineColors = [1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1].map(
  (alpha) => `rgba(255, 190, 130, ${alpha})`,
);

/**
 * Home hero: an edge-to-edge navy panel that runs up behind the menu bar, with
 * Sydney tinted to the brand blue on the right (below the copy on phones).
 * `#home-hero` switches the menu bar to its light colours (`on-hero:` in globals.css).
 */
export function Hero() {
  const { heroCity } = photos;

  return (
    <section
      id="home-hero"
      className="relative isolate overflow-hidden bg-ink px-4 pt-22 text-ink-foreground"
    >
      {/* The city: greyscale, then coloured by the blue laid over it. */}
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 -z-10 h-[41rem] w-full [mask-image:linear-gradient(to_bottom,transparent,black_35%)] sm:h-[34rem] lg:h-full lg:w-[68%] lg:[mask-image:linear-gradient(to_right,transparent,black_60%)]"
      >
        <Image
          src={heroCity.src}
          alt={heroCity.alt}
          fill
          preload
          sizes="(min-width: 1024px) 68vw, 100vw"
          className="object-cover object-[50%_42%] brightness-150 contrast-110 grayscale"
        />
        <div className="absolute inset-0 bg-primary mix-blend-multiply" />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/20 to-ink/30" />
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="py-14 sm:py-20 lg:py-16">
          <p className="flex items-center gap-3 text-sm font-medium text-ink-foreground/85">
            <span aria-hidden="true" className="h-0.5 w-10 bg-highlight" />
            {hero.eyebrow}
          </p>

          <h1 className="mt-6 text-5xl leading-[1.02] font-semibold text-balance sm:text-6xl lg:max-w-[8.5em] xl:text-[5.25rem]">
            {before}
            <CanvasText
              text={accent}
              backgroundClassName="bg-highlight"
              colors={lineColors}
              lineGap={4}
              animationDuration={20}
            />
            {after}
          </h1>

          <p className="mt-6 max-w-xl text-lg text-pretty text-ink-foreground/80">
            {hero.subheading}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ArrowLink href={hero.primaryCta.href} variant="highlight">
              {hero.primaryCta.label}
            </ArrowLink>
            <ArrowLink
              href={hero.secondaryCta.href}
              variant="outline"
              className="border-ink-foreground/40 bg-transparent text-ink-foreground hover:border-ink-foreground"
            >
              {hero.secondaryCta.label}
            </ArrowLink>
          </div>

          <ul
            aria-label="What we do"
            className="mt-10 flex max-w-xl flex-wrap gap-x-5 gap-y-2 text-sm text-ink-foreground/75"
          >
            {hero.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>

        <ul className="relative grid gap-3 pt-72 pb-8 sm:grid-cols-3 sm:gap-4 sm:pt-72 sm:pb-10 lg:pt-0">
          {hero.assurances.map((item) => (
            <li
              key={item}
              className="rounded-xl border border-ink-foreground/25 bg-ink/85 p-5 font-heading text-lg sm:p-6"
            >
              {item}
              <span aria-hidden="true" className="mt-3 block h-0.5 w-10 bg-highlight" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
