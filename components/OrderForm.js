"use client";

import { useState } from "react";
import calculateTotal, { sizePrices, toppingPrices, extraPrices } from "../utils/calculateTotal";
import generateOrderRef from "../utils/generateOrderRef";
import styles from "../styles/OrderForm.module.css";

const TOPPINGS = Object.entries(toppingPrices).map(([name, price]) => ({ name, price }));
const EXTRAS = Object.entries(extraPrices).map(([name, price]) => ({ name, price }));
const SIZES = Object.entries(sizePrices).map(([name, price]) => ({ name, price }));

export default function OrderForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [size, setSize] = useState("");
  const [toppings, setToppings] = useState([]);
  const [extras, setExtras] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [orderRef, setOrderRef] = useState("");

  const total = calculateTotal(size, toppings, extras);

  function toggleItem(item, list, setList) {
    if (list.includes(item)) {
      setList(list.filter((x) => x !== item));
    } else {
      setList([...list, item]);
    }
  }

  function validate() {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Full name is required";
    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^0[0-9]{9}$/.test(phone.replace(/\s/g, ""))) {
      newErrors.phone = "Enter a valid SA number e.g. 0821234567";
    }
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!size) newErrors.size = "Please select a pizza size";
    if (toppings.length === 0) newErrors.toppings = "Please select at least one topping";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const ref = generateOrderRef();
    setOrderRef(ref);

    const existing = JSON.parse(localStorage.getItem("pizzaOrders") || "[]");
    const newOrder = {
      id: Date.now(),
      ref,
      name,
      phone,
      email,
      address,
      size,
      toppings,
      extras,
      total,
      status: "new",
      placedAt: new Date().toISOString(),
    };
    localStorage.setItem("pizzaOrders", JSON.stringify([...existing, newOrder]));
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setName(""); setPhone(""); setEmail(""); setAddress("");
    setSize(""); setToppings([]); setExtras([]);
    setErrors({}); setSubmitted(false); setOrderRef("");
  }

  // --- Success screen ---
  if (submitted) {
    return (
      <div className={styles.successCard}>
        <div className={styles.successIcon}>🍕</div>
        <h2 className={styles.successTitle}>Order Confirmed!</h2>
        <p className={styles.successSub}>
          Thanks <strong>{name}</strong>, your pizza is being prepared.
        </p>
        <div className={styles.refBox}>
          <p className={styles.refLabel}>Your Order Reference</p>
          <p className={styles.refNumber}>{orderRef}</p>
          <p className={styles.refNote}>Save this to track your order</p>
        </div>
        <div className={styles.successSummary}>
          <div className={styles.summaryRow}>
            <span>Size</span>
            <span>{size} — R{sizePrices[size]}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Toppings</span>
            <span>{toppings.join(", ")}</span>
          </div>
          {extras.length > 0 && (
            <div className={styles.summaryRow}>
              <span>Extras</span>
              <span>{extras.join(", ")}</span>
            </div>
          )}
          <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
            <span>Total</span>
            <span>R{total}</span>
          </div>
        </div>
        <button onClick={resetForm} className={styles.newOrderBtn}>
          Place Another Order
        </button>
      </div>
    );
  }

  // --- Order form ---
  return (
    <form onSubmit={handleSubmit} noValidate className={styles.form}>

      {/* Customer Details */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Your Details</h2>
        <div className={styles.grid2}>
          <div className={styles.field}>
            <label className={styles.label}>Full Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => { setName(e.target.value); if (errors.name) setErrors((p) => ({ ...p, name: undefined })); }}
              placeholder="Jane Doe"
              className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
            />
            {errors.name && <p className={styles.errorMsg}>{errors.name}</p>}
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Phone Number *</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => { setPhone(e.target.value); if (errors.phone) setErrors((p) => ({ ...p, phone: undefined })); }}
              placeholder="0821234567"
              className={`${styles.input} ${errors.phone ? styles.inputError : ""}`}
            />
            {errors.phone && <p className={styles.errorMsg}>{errors.phone}</p>}
          </div>
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Email Address *</label>
          <input
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors((p) => ({ ...p, email: undefined })); }}
            placeholder="jane@example.com"
            className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
          />
          {errors.email && <p className={styles.errorMsg}>{errors.email}</p>}
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Delivery Address</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="123 Main Street, Pretoria"
            className={styles.input}
          />
        </div>
      </div>

      {/* Pizza Size */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Choose Your Size</h2>
        {errors.size && <p className={styles.toppingError}>{errors.size}</p>}
        <div className={styles.grid3}>
          {SIZES.map(({ name: sizeName, price }) => (
            <button
              key={sizeName}
              type="button"
              onClick={() => { setSize(sizeName); if (errors.size) setErrors((p) => ({ ...p, size: undefined })); }}
              className={`${styles.sizeCard} ${size === sizeName ? styles.sizeCardActive : ""}`}
            >
              <p className={styles.sizeName}>{sizeName}</p>
              <p className={styles.sizePrice}>R{price}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Toppings */}
      <div className={styles.section}>
        <div className={styles.sectionTitleRow}>
          <h2 className={styles.sectionTitle}>Toppings</h2>
          <span className={styles.sectionNote}>Select at least one</span>
        </div>
        {errors.toppings && <p className={styles.toppingError}>{errors.toppings}</p>}
        <div className={styles.checkGrid}>
          {TOPPINGS.map(({ name: toppingName, price }) => (
            <label
              key={toppingName}
              className={`${styles.checkCard} ${toppings.includes(toppingName) ? styles.checkCardActive : ""}`}
            >
              <input
                type="checkbox"
                checked={toppings.includes(toppingName)}
                onChange={() => { toggleItem(toppingName, toppings, setToppings); if (errors.toppings) setErrors((p) => ({ ...p, toppings: undefined })); }}
                className={styles.hiddenCheck}
              />
              <span className={styles.checkName}>{toppingName}</span>
              <span className={styles.checkPrice}>+R{price}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Extras */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Extras</h2>
        <div className={styles.checkGrid}>
          {EXTRAS.map(({ name: extraName, price }) => (
            <label
              key={extraName}
              className={`${styles.checkCard} ${extras.includes(extraName) ? styles.checkCardActive : ""}`}
            >
              <input
                type="checkbox"
                checked={extras.includes(extraName)}
                onChange={() => toggleItem(extraName, extras, setExtras)}
                className={styles.hiddenCheck}
              />
              <span className={styles.checkName}>{extraName}</span>
              <span className={styles.checkPrice}>+R{price}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Order Summary */}
      <div className={`${styles.section} ${styles.summarySection}`}>
        <h2 className={styles.summaryHeading}>Order Summary</h2>
        <div className={styles.summaryList}>
          <div className={styles.summaryRow}>
            <span>{size || "No size selected"}</span>
            <span>{size ? `R${sizePrices[size]}` : "—"}</span>
          </div>
          {toppings.map((t) => (
            <div key={t} className={styles.summaryRow}>
              <span>{t}</span>
              <span>R{toppingPrices[t]}</span>
            </div>
          ))}
          {extras.map((ex) => (
            <div key={ex} className={styles.summaryRow}>
              <span>{ex}</span>
              <span>R{extraPrices[ex]}</span>
            </div>
          ))}
          <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
            <span>Total</span>
            <span>R{total}</span>
          </div>
        </div>
      </div>

      <button type="submit" className={styles.submitBtn}>
        Place Order — R{total}
      </button>
    </form>
  );
}