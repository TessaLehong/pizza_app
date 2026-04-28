import { useEffect } from "react";
import { useRouter } from "next/router";
import AuthForm from '../components/AuthForm';

export default function Login() {
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("pizzaCurrentUser");
    if (user) {
      router.replace("/");
    }
  }, [router]);

  return <AuthForm type="login" />;
}