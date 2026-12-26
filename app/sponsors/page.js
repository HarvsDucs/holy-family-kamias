import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { sponsors } from "../data";

export const metadata = {
  title: "Thank You to Our Sponsors | Holy Family Parish – Kamias",
  description:
    "With gratitude to the sponsors and donors who support the fundraisers of Holy Family Parish, West Kamias, Quezon City.",
};

export default function SponsorsPage() {
  return (
    <main>
      <Header />

      {/* Banner */}
      <section className="relative overflow-hidden bg-navy-deep text-cream">
        <div className="cross-pattern absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-4xl px-6 pb-16 pt-36 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-soft">
            With Grateful Hearts
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-cream sm:text-6xl">
            Thank You to Our Sponsors
          </h1>
          <div className="gold-rule mx-auto my-6" />
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-cream/90">
            Our parish is blessed by people who give generously. Thank you for
            your kindness and support.
          </p>
        </div>
      </section>

      {/* Sponsors */}
      <section className="bg-cream py-12 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
          {sponsors.map((s) => (
            <article
              key={s.name}
              className="grid gap-8 rounded-3xl bg-white p-5 shadow-md ring-1 ring-navy/10 sm:p-10 lg:grid-cols-2 lg:gap-12"
            >
              <div>
                <h2 className="font-display text-4xl font-bold text-navy sm:text-5xl">
                  {s.name}
                </h2>
                <div className="gold-rule my-5" />
                <p className="text-lg font-semibold leading-relaxed text-navy">
                  {s.gift}
                </p>
                <p className="mt-4 text-base leading-relaxed text-navy/90">
                  {s.message}
                </p>

                <div className="mt-8 rounded-2xl bg-parchment p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-navy">
                    About the fundraiser: {s.fundraiser.title}
                  </h3>
                  <dl className="mt-4 space-y-4">
                    {s.fundraiser.details.map((d) => (
                      <div key={d.label}>
                        <dt className="text-sm font-bold text-teal-deep">
                          {d.label}
                        </dt>
                        <dd className="text-base text-navy">{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div>
                <Image
                  src={s.image.src}
                  alt={s.image.alt}
                  width={s.image.width}
                  height={s.image.height}
                  sizes="(max-width: 1024px) 100vw, 512px"
                  className="mx-auto h-auto w-full max-w-lg rounded-2xl shadow-lg ring-1 ring-navy/10"
                />
                <div className="mt-6 text-center">
                  <a
                    href={s.image.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-navy"
                  >
                    See Bigger Picture
                  </a>
                </div>
              </div>
            </article>
          ))}

          <div className="text-center">
            <a href="/" className="btn btn-navy">
              Back to Home
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
