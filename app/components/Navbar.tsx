"use client";

import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/course", label: "Course" },
  { href: "/project", label: "Project" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <header className="site-header">
      <nav className="nav">
        <Link className="brand" href="/">
          Alisa
        </Link>

        <div className="spacer" />

        {/* เมนูหลัก */}
        {nav.map((item) => (
          <Link key={item.href} className="nav-link" href={item.href}>
            {item.label}
          </Link>
        ))}

        {/* เมนูสำหรับคนที่ login แล้ว */}
        {session && (
          <Link className="nav-link" href="/dashboard">
            Dashboard
          </Link>
        )}

        {/* เมนูเฉพาะ admin */}
        {session && (session.user as any).role === "admin" && (
          <Link className="nav-link" href="/admin">
            Admin
          </Link>
        )}

        <div className="spacer" />

        {/* Auth Section */}
        {status === "loading" ? (
          <span className="nav-link">Loading...</span>
        ) : session ? (
          <>
            <span className="nav-link">
              {session.user?.name} (
              {(session.user as any).role})
            </span>
            <button
              className="btn"
              onClick={() => signOut({ callbackUrl: "/" })}
            >
              Logout
            </button>
          </>
        ) : (
          <button className="btn" onClick={() => signIn()}>
            Login
          </button>
        )}
      </nav>
    </header>
  );
}
