"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavLink = { label: string; href: string };

export function Header({ brand, homeLabel, nav, contact }: { brand: ReactNode; homeLabel: string; nav: readonly NavLink[]; contact: NavLink }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = (onClick?: () => void) => (
    <>
      {nav.map((item) => (
        <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={onClick}>
          {item.label}
        </Link>
      ))}
      <Link href={contact.href} className="d-btn" onClick={onClick}>
        {contact.label}
      </Link>
    </>
  );

  return (
    <header className="d-header">
      <div className="d-wrap d-header__bar">
        <Link href="/" className="d-brand" aria-label={homeLabel}>
          {brand}
        </Link>
        <nav className="d-nav" aria-label="メインメニュー">
          {links()}
        </nav>
        <button type="button" className="d-menu-btn" aria-expanded={open} aria-controls="d-menu" onClick={() => setOpen((v) => !v)}>
          {open ? "閉じる" : "メニュー"}
        </button>
      </div>
      {open ? (
        <nav id="d-menu" className="d-wrap d-menu" aria-label="メインメニュー">
          {links(() => setOpen(false))}
        </nav>
      ) : null}
    </header>
  );
}
