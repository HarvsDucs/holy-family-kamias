import Image from "next/image";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { pillars } from "../../data";

export function generateStaticParams() {
  return pillars.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pillar = pillars.find((p) => p.slug === slug);
  if (!pillar) return {};
  return {
    title: `${pillar.title} | Holy Family Parish – Kamias`,
    description: pillar.intro,
  };
}

export default async function PillarPage({ params }) {
  const { slug } = await params;
  const pillar = pillars.find((p) => p.slug === slug);
  if (!pillar) notFound();

  return (
    <main>
      <Header />

      {/* Banner */}
      <section className="relative overflow-hidden bg-navy-deep text-cream">
        <div className="cross-pattern absolute inset-0 opacity-40" />
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-teal/20 blur-3xl" />
        <div className="absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 pb-16 pt-36 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-soft">
            {pillar.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-cream sm:text-6xl">
            {pillar.title}
          </h1>
          <div className="gold-rule mx-auto my-6" />
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-cream/90">
            {pillar.intro}
          </p>
        </div>
      </section>

      {/* Sections */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-5xl space-y-16 px-6 sm:space-y-24">
          {pillar.sections.map((s, i) => (
            <div
              key={s.heading}
              className={`flex flex-col gap-8 lg:items-center lg:gap-12 ${
                i % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
              }`}
            >
              <div className="lg:w-1/2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg ring-1 ring-navy/10">
                  <Image
                    src={s.image}
                    alt={s.heading}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 512px"
                  />
                </div>
              </div>

              {/* Text */}
              <div className="lg:w-1/2">
                <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">
                  {s.heading}
                </h2>
                <div className="gold-rule my-5" />
                <p className="text-base leading-relaxed text-navy/90 sm:text-lg">
                  {s.text}
                </p>
              </div>
            </div>
          ))}

          <div className="text-center">
            <a
              href="/#about"
              className="btn btn-navy"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M11 18l-6-6 6-6" />
              </svg>
              Back to About
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
