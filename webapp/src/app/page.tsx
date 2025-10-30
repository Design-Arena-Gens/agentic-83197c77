import Image from "next/image";

import { fetchIceRollerReport } from "@/lib/daraz";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "BDT",
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat("en-US");

function formatPrice(value: number | null) {
  if (value === null) {
    return "—";
  }

  return priceFormatter.format(value);
}

function formatRating(value: number | null) {
  if (value === null) {
    return "No rating data";
  }

  return `${value.toFixed(2)} / 5`;
}

function formatReviews(value: number | null) {
  if (value === null) {
    return "No reviews";
  }

  return `${numberFormatter.format(value)} review${value === 1 ? "" : "s"}`;
}

export default async function Home() {
  const report = await fetchIceRollerReport();
  const { cheapest, items, stats } = report;
  const topProducts = items.slice(0, 12);
  const updatedAtDhaka = new Date(report.lastUpdated).toLocaleString("en-US", {
    timeZone: "Asia/Dhaka",
    hour12: true,
  });

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16">
        <header className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-400">
            Daraz Bangladesh Insight
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl">
            Cheapest Ice Roller – Market Snapshot
          </h1>
          <p className="text-base text-slate-300">
            Live pricing intelligence pulled directly from Daraz Bangladesh for
            the “ice roller” search term. Updated {updatedAtDhaka} (Dhaka time).
          </p>
        </header>

        {cheapest ? (
          <section className="grid gap-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl shadow-sky-500/5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="flex flex-col justify-between gap-6">
              <div className="flex items-start gap-4">
                {cheapest.imageUrl ? (
                  <Image
                    src={cheapest.imageUrl}
                    alt={cheapest.name}
                    width={160}
                    height={160}
                    className="h-28 w-28 flex-shrink-0 rounded-2xl object-cover ring-1 ring-slate-800"
                  />
                ) : (
                  <div className="flex h-28 w-28 items-center justify-center rounded-2xl bg-slate-800 text-slate-400">
                    No image
                  </div>
                )}
                <div className="flex flex-col gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/60 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-300">
                    Lowest Price
                  </span>
                  <h2 className="text-2xl font-semibold leading-tight text-slate-50">
                    {cheapest.name}
                  </h2>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
                    <span>{cheapest.seller ?? "Unknown seller"}</span>
                    <span className="text-slate-500">•</span>
                    <span>{cheapest.location ?? "Location not listed"}</span>
                    {cheapest.soldText ? (
                      <>
                        <span className="text-slate-500">•</span>
                        <span>{cheapest.soldText}</span>
                      </>
                    ) : null}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-wide text-slate-400">
                    Price
                  </span>
                  <span className="text-3xl font-bold text-sky-300">
                    {cheapest.formattedPrice}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-wide text-slate-400">
                    Rating
                  </span>
                  <span className="text-lg font-semibold">
                    {formatRating(cheapest.rating)}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-wide text-slate-400">
                    Reviews
                  </span>
                  <span className="text-lg font-semibold">
                    {formatReviews(cheapest.reviewCount)}
                  </span>
                </div>
                {cheapest.originalPrice && cheapest.originalPrice > cheapest.price ? (
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-wide text-slate-400">
                      Savings
                    </span>
                    <span className="text-lg font-semibold text-emerald-300">
                      {priceFormatter.format(cheapest.originalPrice - cheapest.price)}
                    </span>
                  </div>
                ) : null}
              </div>
              {cheapest.productUrl ? (
                <a
                  href={cheapest.productUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-sky-500/90 px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-sky-400"
                >
                  View on Daraz
                  <span aria-hidden>↗</span>
                </a>
              ) : null}
            </div>

            <dl className="grid gap-4 self-center rounded-2xl border border-slate-800 bg-slate-950/40 p-6 text-sm text-slate-300">
              <div className="flex items-center justify-between gap-4 rounded-xl bg-slate-900/70 px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-slate-400">
                  Total Listings Analysed
                </dt>
                <dd className="text-xl font-semibold text-slate-50">
                  {stats.totalItems}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 rounded-xl bg-slate-900/70 px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-slate-400">
                  Average Price
                </dt>
                <dd className="text-lg font-semibold text-sky-200">
                  {formatPrice(stats.averagePrice)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 rounded-xl bg-slate-900/70 px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-slate-400">
                  Median Price
                </dt>
                <dd className="text-lg font-semibold text-sky-200">
                  {formatPrice(stats.medianPrice)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 rounded-xl bg-slate-900/70 px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-slate-400">
                  Price Range
                </dt>
                <dd className="text-lg font-semibold text-sky-200">
                  {formatPrice(stats.lowestPrice)} – {formatPrice(stats.highestPrice)}
                </dd>
              </div>
            </dl>
          </section>
        ) : (
          <section className="rounded-3xl border border-red-500/40 bg-red-500/10 p-8 text-red-100">
            <h2 className="text-xl font-semibold">No data available</h2>
            <p className="mt-2 text-sm text-red-200">
              The request to Daraz did not return any listings. Please refresh to
              try again.
            </p>
          </section>
        )}

        {topProducts.length > 0 ? (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-slate-100">
                Top Listings (sorted by price)
              </h3>
              <span className="text-xs uppercase tracking-wide text-slate-400">
                Showing first {topProducts.length} of {stats.totalItems} products
              </span>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-800">
              <table className="min-w-full divide-y divide-slate-800 text-left text-sm">
                <thead className="bg-slate-900/80 text-xs uppercase tracking-wide text-slate-400">
                  <tr>
                    <th scope="col" className="px-4 py-3">
                      Product
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Seller
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Rating
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Price
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Link
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/80 bg-slate-950/80">
                  {topProducts.map((product, index) => (
                    <tr
                      key={`${product.productUrl ?? product.name}-${index}`}
                      className="hover:bg-slate-900/70"
                    >
                      <td className="flex items-start gap-3 px-4 py-4">
                        {product.imageUrl ? (
                          <Image
                            src={product.imageUrl}
                            alt={`${product.name} thumbnail`}
                            width={64}
                            height={64}
                            className="h-12 w-12 rounded-xl object-cover ring-1 ring-slate-800"
                          />
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-xs text-slate-400">
                            N/A
                          </div>
                        )}
                        <div className="flex flex-col gap-1">
                          <span className="font-medium text-slate-50">
                            {product.name}
                          </span>
                          {product.soldText ? (
                            <span className="text-xs text-slate-400">
                              {product.soldText}
                            </span>
                          ) : null}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-slate-300">
                        {product.seller ?? "—"}
                        {product.location ? (
                          <div className="text-xs text-slate-500">
                            {product.location}
                          </div>
                        ) : null}
                      </td>
                      <td className="px-4 py-4 text-slate-300">
                        {formatRating(product.rating)}
                        <div className="text-xs text-slate-500">
                          {formatReviews(product.reviewCount)}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sky-200">
                        {product.formattedPrice}
                        {product.originalPrice &&
                        product.originalPrice > product.price ? (
                          <div className="text-xs text-slate-400 line-through">
                            {formatPrice(product.originalPrice)}
                          </div>
                        ) : null}
                      </td>
                      <td className="px-4 py-4">
                        {product.productUrl ? (
                          <a
                            href={product.productUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-sky-500/90 px-3 py-1 text-xs font-semibold text-slate-900 transition hover:bg-sky-400"
                          >
                            Open
                            <span aria-hidden>↗</span>
                          </a>
                        ) : (
                          <span className="text-xs text-slate-500">Unavailable</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
