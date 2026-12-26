// Closed by default so fees are available without being prominent.
export default function Fees({ fees }) {
  return (
    <details className="mt-10 rounded-2xl border border-navy/20 px-5 text-navy sm:px-6">
      <summary className="min-h-14 cursor-pointer py-4 text-sm font-semibold">
        See fees
      </summary>
      <ul className="space-y-4 pb-4 text-sm">
        {fees.map((f) => (
          <li key={f.label}>
            <span className="font-semibold">
              {f.label}: {f.price}
            </span>
            <span className="block text-navy/90">{f.note}</span>
          </li>
        ))}
      </ul>
      <p className="border-t border-navy/10 py-4 text-sm text-navy/90">
        Please confirm the current fees with the parish office.
      </p>
    </details>
  );
}
