import Image from "next/image";
import Header from "../components/Header";
import Fees from "../components/Fees";
import Footer from "../components/Footer";
import { weddingInfo, parish } from "../data";

export const metadata = {
  title: "Church Weddings | Holy Family Parish – Kamias",
  description:
    "Schedule, requirements, and reminders for church weddings at Holy Family Parish, West Kamias, Quezon City.",
};

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function WeddingsPage() {
  return (
    <main>
      <Header />

      {/* Banner */}
      <section className="relative overflow-hidden bg-navy-deep text-cream">
        <div className="cross-pattern absolute inset-0 opacity-40" />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 pb-16 pt-36 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-soft">
            {weddingInfo.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-cream sm:text-6xl">
            {weddingInfo.title}
          </h1>
          <div className="gold-rule mx-auto my-6" />
          <p className="mx-auto max-w-xl text-base leading-relaxed text-cream/90">
            {weddingInfo.intro}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="relative mb-12 aspect-[4/3] overflow-hidden rounded-3xl shadow-lg ring-1 ring-navy/10 sm:aspect-[16/9]">
            <Image
              src={weddingInfo.image}
              alt="The main altar of Holy Family Parish Kamias"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
              priority
            />
          </div>

          <div className="grid gap-10 lg:grid-cols-3">
            <div className="space-y-8 lg:col-span-2">
              <div>
                <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                  Reserving Your Date
                </h2>
                <div className="gold-rule my-4" />
                <p className="text-base leading-relaxed text-navy/90">
                  {weddingInfo.schedule}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                  Good to Know
                </h2>
                <div className="gold-rule my-4" />
                <ul className="space-y-3">
                  {weddingInfo.reminders.map((r) => (
                    <li
                      key={r}
                      className="flex gap-3 text-base leading-relaxed text-navy/90"
                    >
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-navy/5">
              <h2 className="font-display text-2xl font-bold text-navy">
                Requirements
              </h2>
              <div className="gold-rule my-4" />
              <ul className="space-y-4">
                {weddingInfo.requirements.map((req) => (
                  <li key={req} className="flex gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-teal-deep">
                      <CheckIcon />
                    </span>
                    <span className="text-sm leading-relaxed text-navy/90">
                      {req}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-navy/10 pt-5 text-sm leading-relaxed text-navy/90">
                To reserve a date or ask about requirements, please coordinate
                with the parish office or message us on{" "}
                <a
                  href={parish.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 font-semibold text-teal-deep underline decoration-gold/60 underline-offset-4 hover:text-navy-deep"
                >
                  Facebook
                </a>
                .
              </p>
            </aside>
          </div>

          <Fees fees={weddingInfo.fees} />

          <div className="mt-12 text-center">
            <a
              href="/#office"
              className="btn btn-navy"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M11 18l-6-6 6-6" />
              </svg>
              Back to Parish Office Services
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
