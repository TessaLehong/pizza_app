import { useEffect } from "react";
import { useRouter } from "next/router";
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import FeaturedPizzas from '../components/FeaturedPizzas';
import Footer from '../components/Footer';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("pizzaCurrentUser");
    if (!user) {
      router.replace("/login");
    }
  }, [router]);

  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedPizzas />
      <Footer />
    </>
  );
}