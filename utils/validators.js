export function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

export function validatePhone(phone) {
  const regex = /^[0-9]{10,15}$/;
  return regex.test(phone);
}

export function validateRequired(value) {
  return value && value.trim() !== '';
}

export function validateOrder(order) {
  const errors = {};

  if (!validateRequired(order.name)) {
    errors.name = 'Full name is required';
  }

  if (!validateEmail(order.email)) {
    errors.email = 'Valid email is required';
  }

  if (!validatePhone(order.phone)) {
    errors.phone = 'Valid phone number is required';
  }

  if (!validateRequired(order.address)) {
    errors.address = 'Delivery address is required';
  }

  if (!order.size) {
    errors.size = 'Please select pizza size';
  }

  if (!order.base) {
    errors.base = 'Please select pizza base';
  }

  if (!order.toppings || order.toppings.length === 0) {
    errors.toppings = 'Choose at least one topping';
  }

  return errors;
}