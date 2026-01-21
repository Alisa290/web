"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const [username, setUsername] = useState("demo");
  const [password, setPassword] = useState("1234");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const res = await signIn("credentials", {
      redirect: false,
      username,
      password,
      callbackUrl,
    });

    if (!res?.ok) {
      setError("Username หรือ Password ไม่ถูกต้อง");
      return;
    }

    router.push(callbackUrl);
  }

  return (
    <section className="container">
      <h1>Login</h1>

      <form className="card" onSubmit={handleSubmit}>
        <label>Username</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button className="btn" type="submit">
          Login
        </button>
      </form>

      <p className="muted">
        Demo user: <b>demo</b> / <b>1234</b> (user)
        <br />
        Admin: <b>admin</b> / <b>admin123</b> (admin)
      </p>
    </section>
  );
}
