import Link from "next/link";
import { HeroDiamondVideo } from "@/components/hero-diamond-video";
import { Container } from "@/components/frame";
import type { Locale } from "@/lib/i18n";

type HomeHeroCopy = {
  eyebrow: string;
  title: string;
  lede: string;
  cta: string;
  secondary: string;
};

export function HomeHero({ locale, copy }: { locale: Locale; copy: HomeHeroCopy }) {
  return (
    <section
      className="relative isolate w-full overflow-hidden min-h-[72svh] max-h-[88svh] h-[80svh] md:min-h-[78vh] md:max-h-[92vh] md:h-[85vh]"
      data-testid="home-hero"
    >
      <div className="absolute inset-0">
        <HeroDiamondVideo />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(244,241,234,0.98)_0%,rgba(244,241,234,0.92)_28%,rgba(244,241,234,0.55)_52%,transparent_78%)] md:bg-[linear-gradient(to_top_right,rgba(244,241,234,0.98)_0%,rgba(244,241,234,0.88)_32%,rgba(244,241,234,0.45)_58%,transparent_82%)]"
        aria-hidden
      />
      <div className="relative flex h-full min-h-[inherit] flex-col justify-end pb-10 pt-14 md:justify-center md:pb-16 md:pt-20">
        <Container className="!px-5 md:!px-8">
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted">{copy.eyebrow}</p>
          <h1 className="mt-5 max-w-4xl font-serif text-[3.25rem] font-normal leading-[0.92] text-ink md:text-8xl">{copy.title}</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{copy.lede}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href={`/${locale}/diamanten`} className="btn btn-solid">
              {copy.cta}
            </Link>
            <Link href={`/${locale}/wissen/4c`} className="btn btn-line">
              {copy.secondary}
            </Link>
          </div>
        </Container>
      </div>
    </section>
  );
}