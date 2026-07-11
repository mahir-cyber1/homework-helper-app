"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

const ITEMS = [
  { href: "/", label: "Aufgaben", icon: "⌂" },
  { href: "/training", label: "Training", icon: "✎" },
  { href: "/league", label: "Liga", icon: "★" },
];

export default function AppNavigation() {
  const pathname = usePathname();
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!supabase) return undefined;
    supabase.auth.getUser().then(({ data }) => setUser(data.user || null));
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => setUser(session?.user || null)
    );
    return () => subscription.unsubscribe();
  }, []);

  const username = String(user?.user_metadata?.sign_username || "").toLowerCase();
  const email = String(user?.email || "").toLowerCase();
  const isAdmin =
    String(user?.user_metadata?.role || "").toLowerCase() === "admin" ||
    username === "memed" ||
    email === "memed@sign.local";
  const accountItem = user
    ? { href: isAdmin ? "/admin" : "/profile", label: isAdmin ? "Admin" : "Profil", icon: "●" }
    : { href: "/login", label: "Login", icon: "●" };
  const items = [...ITEMS, accountItem];

  if (pathname === "/reset-password") return null;

  return (
    <nav className="app-bottom-nav no-print" aria-label="App Navigation" style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}>
      {items.map((item) => {
        const active = pathname === item.href ||
          (item.href === "/" && pathname === "/homework") ||
          (item.href === "/profile" && pathname === "/music");
        return (
          <Link key={item.href} href={item.href} className={`app-bottom-nav__item${active ? " is-active" : ""}`} aria-current={active ? "page" : undefined}>
            <span className="app-bottom-nav__icon" aria-hidden="true">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
