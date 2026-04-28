export default function generateOrderRef() {
  const random = Math.floor(1000 + Math.random() * 9000);
  const date = new Date().getTime().toString().slice(-4);
  return `PZ-${date}${random}`;
}