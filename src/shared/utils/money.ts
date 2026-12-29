/**
 * Format integer minor units (paise) to INR currency string.
 */
export function formatPaiseToInr(paise: string | number | bigint): string {
  const amount = Number(BigInt(paise)) / 100;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
}
