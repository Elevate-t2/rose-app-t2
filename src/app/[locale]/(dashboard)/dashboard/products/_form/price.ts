// The API sends discountType "PERCENT" with discountValue (see POST /api/products).
export function getPriceAfterDiscount(price: string, discount: string): string {
  const priceNumber = Number(price);
  const discountNumber = Number(discount || 0);

  // Nothing to show yet when the input is empty or invalid.
  if (!price || priceNumber <= 0 || discountNumber < 0 || discountNumber > 100) return "";

  const discountAmount = priceNumber * (discountNumber / 100);
  const result = priceNumber - discountAmount;

  return String(Math.round(result * 100) / 100);
}