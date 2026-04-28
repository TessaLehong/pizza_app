import Link from "next/link";
import Image from "next/image";
import styles from "../styles/FeaturedPizzas.module.css";

const pizzas = [
  {
    name: "Pepperoni Feast",
    description: "Loaded with pepperoni, mozzarella, and a rich tomato base.",
    toppings: ["Pepperoni", "Mozzarella"],
    price: 120,
    img: "/images/pizza1.jpg",
    badge: "Most Popular",
  },
  {
    name: "Chicken Supreme",
    description: "Grilled chicken, red onions, and bell peppers on a thick base.",
    toppings: ["Grilled Chicken", "Red Onions", "Bell Peppers"],
    price: 135,
    img: "/images/pizza2.jpg",
    badge: "Chef's Pick",
  },
  {
    name: "Veggie Delight",
    description: "Spinach, mushrooms, olives, and bell peppers on a thin crispy base.",
    toppings: ["Spinach", "Mushrooms", "Olives", "Bell Peppers"],
    price: 110,
    img: "/images/pizza3.jpg",
    badge: "Vegetarian",
  },
  {
    name: "Meat Lover",
    description: "Pepperoni, bacon bits, and grilled chicken piled high on a thick base.",
    toppings: ["Pepperoni", "Bacon Bits", "Grilled Chicken"],
    price: 182,
    img: "/images/meaty_pizza.jpg",
    badge: "Go Big",
  },
  {
    name: "Hot Corner",
    description: "Jalapeños, pepperoni, and mozzarella. Only for the brave.",
    toppings: ["Jalapeños", "Pepperoni", "Mozzarella"],
    price: 126,
    img: "/images/jalapeno_pizza.jpg",
    badge: "Spicy",
  },
  {
    name: "The Classic",
    description: "Simple and timeless — mozzarella and mushrooms on a thin crust.",
    toppings: ["Mozzarella", "Mushrooms"],
    price: 104,
    img: "/images/cheese.jpg",
    badge: "Simple & Good",
  },
];

export default function FeaturedPizzas() {
  return (
    <section className={styles.section} id="featured">
      <div className={styles.wrapper}>

        <div className={styles.header}>
          <p className={styles.eyebrow}>Our Menu</p>
          <h2 className={styles.title}>Fan Favourites</h2>
          <p className={styles.sub}>
            Pick from our most loved combinations, or head to the order page to build your own from scratch.
          </p>
        </div>

        <div className={styles.grid}>
          {pizzas.map((pizza, index) => (
            <div key={index} className={styles.card}>

              {/* Image or emoji depending on availability */}
              {pizza.img ? (
                <div className={styles.imgWrapper}>
                  <Image
                    src={pizza.img}
                    alt={pizza.name}
                    fill
                    className={styles.img}
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                  />
                </div>
              ) : (
                <div className={styles.emojiWrapper}>
                  <span className={styles.emoji}>{pizza.emoji}</span>
                </div>
              )}

              <div className={styles.cardBody}>
                <span className={styles.badge}>{pizza.badge}</span>
                <h3 className={styles.cardName}>{pizza.name}</h3>
                <p className={styles.cardDesc}>{pizza.description}</p>
                <div className={styles.toppings}>
                  {pizza.toppings.map((t, i) => (
                    <span key={i} className={styles.topping}>{t}</span>
                  ))}
                </div>
                <div className={styles.cardFooter}>
                  <span className={styles.price}>R{pizza.price}</span>
                  <Link href="/order" className={styles.orderBtn}>
                    Order This →
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <p className={styles.ctaText}>Want something different? Build your own pizza your way.</p>
          <Link href="/order" className={styles.ctaBtn}>
            Customise Your Order
          </Link>
        </div>

      </div>
    </section>
  );
}