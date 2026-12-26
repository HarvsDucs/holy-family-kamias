import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ministries, parish } from "../data";

export const metadata = {
  title: "Parish Ministries | Holy Family Parish – Kamias",
  description:
    "Discover and join the ministries of Holy Family Parish, West Kamias, Quezon City — share your gifts and serve the community.",
};

export default function MinistriesPage() {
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
            Share Your Gifts
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-cream sm:text-6xl">
            Parish Ministries
          </h1>
          <div className="gold-rule mx-auto my-6" />
          <p className="mx-auto max-w-xl text-base leading-relaxed text-cream/90">
            Every gift and talent has a place in the mission of the Church.
            Explore our ministries below and answer the call to serve — we would
            be blessed to have you join us.
          </p>
        </div>
      </section>

      {/* Ministries grid */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {ministries.map((m) => (
              <article
                key={m.name}
                className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-navy/5 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Picture, or the parish logo when there is none */}
                <div
                  className="relative flex aspect-[4/3] items-center justify-center bg-parchment"
                >
                  {m.image ? (
                    <Image
                      src={m.image}
                      alt={m.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <Image
                      src="/assets/emblem.png"
                      alt=""
                      width={160}
                      height={160}
                      className="h-40 w-40 object-contain"
                    />
                  )}
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-xl font-bold leading-snug text-navy">
                    {m.name}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/90">
                    {m.blurb}
                  </p>
                  <a
                    href={`mailto:${parish.email}?subject=${encodeURIComponent(
                      `Joining the ${m.name}`
                    )}&body=${encodeURIComponent(
                      `Hello! I would like to learn more about joining the ${m.name}.`
                    )}`}
                    className="group mt-5 btn btn-navy sm:self-start"
                  >
                    Join this ministry
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-relaxed text-navy/90">
            Interested in serving but not sure where to begin? Visit the parish
            office or message us on{" "}
            <a
              href={parish.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 font-semibold text-teal-deep underline decoration-gold/60 underline-offset-4 hover:text-navy-deep"
            >
              Facebook
            </a>{" "}
            and we will help you find your place.
          </p>

          <div className="mt-10 text-center">
            <a
              href="/#home"
              className="btn btn-navy"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M11 18l-6-6 6-6" />
              </svg>
              Back to Home
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
