"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "../styles/Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const user = localStorage.getItem("pizzaCurrentUser");
    setLoggedIn(!!user);
  }, []);

  function handleLogout() {
    localStorage.removeItem("pizzaCurrentUser");
    setLoggedIn(false);
    router.push("/login");
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.wrapper}>
        <Link href="/" className={styles.logo}>
          Pizza Corner
        </Link>
        <div className={styles.menu}>
          <Link
            href="/"
            className={`${styles.link} ${pathname === "/" ? styles.active : ""}`}
          >
            Home
          </Link>
          <Link
            href="/order"
            className={`${styles.link} ${pathname === "/order" ? styles.active : ""}`}
          >
            Menu
          </Link>

          {mounted && loggedIn && (
            <Link
              href="/dashboard"
              className={`${styles.link} ${pathname === "/dashboard" ? styles.active : ""}`}
            >
              Dashboard
            </Link>
          )}

          {mounted && loggedIn && (
            <Link
              href="/analytics"
              className={`${styles.link} ${pathname === "/analytics" ? styles.active : ""}`}
            >
              Analytics
            </Link>
          )}

          {mounted ? (
            loggedIn ? (
              <button onClick={handleLogout} className={styles.logoutBtn}>
                Log Out
              </button>
            ) : (
              <>
                <Link href="/login" className={styles.link}>
                  Login
                </Link>
                <Link href="/signup" className={styles.orderBtn}>
                  Sign Up
                </Link>
              </>
            )
          ) : (
            <>
              <Link href="/login" className={styles.link}>
                Login
              </Link>
              <Link href="/signup" className={styles.orderBtn}>
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}