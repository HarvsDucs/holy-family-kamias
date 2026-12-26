import Link from "next/link";
import { ministries } from "../data";

export default function Ministries() {
  return (
    <section id="ministries" className="relative bg-parchment py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-deep">
            Get Involved
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold text-navy sm:text-5xl">
            Parish Ministries
          </h2>
          <div className="gold-rule mx-auto my-6" />
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-navy/90">
            There is a place for everyone in the life of our parish. Discover the
            many ministries where you can share your gifts, grow in faith, and
            serve God and one another.
          </p>
        </div>

        <ul className="mx-auto mt-10 grid max-w-4xl gap-x-10 gap-y-4 sm:grid-cols-2">
          {ministries.map((m) => (
            <li key={m.name} className="flex gap-3 text-base font-medium text-navy">
              <span aria-hidden="true" className="mt-3 h-2.5 w-2.5 shrink-0 rounded-full bg-gold" />
              {m.name}
            </li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <Link
            href="/ministries"
            className="btn btn-gold"
          >
            Explore Our Ministries
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
