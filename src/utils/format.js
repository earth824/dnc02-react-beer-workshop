export function formatPrice(amount) {
  return `฿${amount.toLocaleString('th-TH', { minimumFractionDigits: 2 })}`;
}
