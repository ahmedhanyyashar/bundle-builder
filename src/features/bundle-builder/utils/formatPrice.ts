export function formatPrice(cents: number, unit?: string): string {
  const dollars = (cents / 100).toFixed(2)
  return unit ? `$${dollars}${unit}` : `$${dollars}`
}

export function financingLabel(totalCents: number, months = 12): string {
  return `as low as ${formatPrice(Math.ceil(totalCents / months), "/mo")}`
}
