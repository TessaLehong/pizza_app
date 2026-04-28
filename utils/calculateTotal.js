const sizePrices = {
  Small: 70,
  Medium: 100,
  Large: 140,
};

const toppingPrices = {
  Cheese: 15,
  Pepperoni: 20,
  Mushroom: 12,
  Chicken: 18,
  Pineapple: 10,
  Bacon: 22,
  Olives: 12,
  Jalapeno: 10,
};

const extraPrices = {
  "Extra Cheese": 18,
  "Garlic Sauce": 12,
  Coke: 20,
};

export { sizePrices, toppingPrices, extraPrices };

export default function calculateTotal(size, toppings = [], extras = []) {
  let total = 0;

  if (size && sizePrices[size]) {
    total += sizePrices[size];
  }

  toppings.forEach((item) => {
    total += toppingPrices[item] || 0;
  });

  extras.forEach((item) => {
    total += extraPrices[item] || 0;
  });

  return total;
}