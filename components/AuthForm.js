"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from '../styles/Authform.module.css';

export default function AuthForm({ type }) {
  const isSignup = type === 'signup';
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({});

  function validate() {
    const newErrors = {};
    if (isSignup && !name.trim()) newErrors.name = 'Full name is required';
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (isSignup && password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (isSignup && password !== confirm) {
      newErrors.confirm = 'Passwords do not match';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    if (isSignup) {
      const users = JSON.parse(localStorage.getItem('pizzaUsers') || '[]');
      const exists = users.find((u) => u.email === email);
      if (exists) {
        setErrors({ email: 'An account with this email already exists' });
        return;
      }
      users.push({ name, email, password });
      localStorage.setItem('pizzaUsers', JSON.stringify(users));
      localStorage.setItem('pizzaCurrentUser', JSON.stringify({ name, email }));
    } else {
      const users = JSON.parse(localStorage.getItem('pizzaUsers') || '[]');
      const user = users.find((u) => u.email === email && u.password === password);
      if (!user) {
        setErrors({ password: 'Incorrect email or password' });
        return;
      }
      localStorage.setItem('pizzaCurrentUser', JSON.stringify({ name: user.name, email }));
    }

    router.push('/'); // ← redirect to homepage after login or signup
  }

  return (
    <div className={styles.page}>

      {/* Left branding panel */}
      <div className={styles.panel}>
        <p className={styles.panelLogo}> Pizza Corner</p>
        <h2 className={styles.panelTitle}>
          {isSignup ? 'Join the Pizza Corner family.' : 'Good to have you back.'}
        </h2>
        <p className={styles.panelSub}>
          {isSignup
            ? 'Create an account to place orders, track delivery, and more.'
            : 'Log in to your account and get ordering in seconds.'}
        </p>
        <div className={styles.panelStats}>
          <div className={styles.panelStat}>
            <span className={styles.panelStatNum}>10+</span>
            <span className={styles.panelStatLabel}>Toppings</span>
          </div>
          <div className={styles.panelStat}>
            <span className={styles.panelStatNum}>2</span>
            <span className={styles.panelStatLabel}>Crust Styles</span>
          </div>
          <div className={styles.panelStat}>
            <span className={styles.panelStatNum}>30min</span>
            <span className={styles.panelStatLabel}>Delivery</span>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className={styles.formSide}>
        <div className={styles.formInner}>
          <h1 className={styles.formTitle}>
            {isSignup ? 'Create an Account' : 'Welcome Back'}
          </h1>
          <p className={styles.formSub}>
            {isSignup
              ? 'Sign up to start ordering from Pizza Corner'
              : 'Log in to your Pizza Corner account'}
          </p>

          <form onSubmit={handleSubmit} noValidate className={styles.form}>
            {isSignup && (
              <div className={styles.field}>
                <label className={styles.label}>Full Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => { setName(e.target.value); if (errors.name) setErrors((p) => ({ ...p, name: undefined })); }}
                  placeholder="Jane Doe"
                  className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                />
                {errors.name && <p className={styles.errorMsg}>{errors.name}</p>}
              </div>
            )}

            <div className={styles.field}>
              <label className={styles.label}>Email Address *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors((p) => ({ ...p, email: undefined })); }}
                placeholder="jane@example.com"
                className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
              />
              {errors.email && <p className={styles.errorMsg}>{errors.email}</p>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Password *</label>
              <input
                type="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); if (errors.password) setErrors((p) => ({ ...p, password: undefined })); }}
                placeholder={isSignup ? 'At least 6 characters' : 'Your password'}
                className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
              />
              {errors.password && <p className={styles.errorMsg}>{errors.password}</p>}
            </div>

            {isSignup && (
              <div className={styles.field}>
                <label className={styles.label}>Confirm Password *</label>
                <input
                  type="password"
                  value={confirm}
                  onChange={(e) => { setConfirm(e.target.value); if (errors.confirm) setErrors((p) => ({ ...p, confirm: undefined })); }}
                  placeholder="Repeat your password"
                  className={`${styles.input} ${errors.confirm ? styles.inputError : ''}`}
                />
                {errors.confirm && <p className={styles.errorMsg}>{errors.confirm}</p>}
              </div>
            )}

            <button type="submit" className={styles.submitBtn}>
              {isSignup ? 'Create Account' : 'Log In'}
            </button>
          </form>

          <p className={styles.switchText}>
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            <Link href={isSignup ? '/login' : '/signup'} className={styles.switchLink}>
              {isSignup ? 'Log in' : 'Sign up'}
            </Link>
          </p>
        </div>
      </div>

    </div>
  );
}