export default function formatCurrency(amount) {
  return `R${Number(amount).toFixed(2)}`;
}