export function formatTwdFromCents(priceCents) {
  const n = Number.isFinite(priceCents) ? priceCents : 0;
  const dollars = n / 100;
  return new Intl.NumberFormat("zh-TW", {
    style: "currency",
    currency: "TWD",
    maximumFractionDigits: 0
  }).format(dollars);
}


