import Link from "next/link";
import { sevenSacraments } from "../data";

export default function Sacraments() {
  return (
    <section id="sacraments" className="relative bg-parchment py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-deep">
            Grace &amp; Sacraments
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold text-navy sm:text-5xl">
            Sacramental Life
          </h2>
          <div className="gold-rule mx-auto my-6" />
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-navy/90">
            The sacraments are sacred signs of God&apos;s grace. We are honored
            to walk with you through every milestone of your faith journey.
          </p>
        </div>

        <Link
          href="/sacraments"
          className="group mt-12 flex flex-col items-center rounded-3xl bg-white p-6 text-center shadow-sm ring-1 ring-navy/5 transition-all hover:-translate-y-1 hover:shadow-lg sm:p-12"
        >
          <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-gold transition-colors group-hover:bg-gold group-hover:text-navy-deep">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v18M5 8h14M7 21h10" />
              <path d="M9 8c0 2 1 3 3 3s3-1 3-3" />
            </svg>
          </span>
          <h3 className="font-display text-3xl font-bold text-navy">
            The Seven Sacraments
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-navy/90">
            From Baptism to Matrimony, discover the seven sacraments of the
            Church and how to receive them in our parish.
          </p>

          <p className="mt-6 text-base font-semibold leading-relaxed text-navy">
            {sevenSacraments.map((s) => s.title).join(", ")}
          </p>

          <span className="mt-8 btn btn-gold">
            Explore the Sacraments
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  );
}
