"use client";

import { useEffect, useState, type ReactNode } from "react";

export type NavLink = { label: string; href: string };

export function Header({ brand, homeLabel, nav, contact }: { brand: ReactNode; homeLabel: string; nav: readonly NavLink[]; contact: NavLink }) {
  const [pathname, setPathname] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => setPathname(window.location.pathname), []);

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
        <a key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={onClick}>
          {item.label}
        </a>
      ))}
      <a href={contact.href} className="d-btn" onClick={onClick}>
        {contact.label}
      </a>
    </>
  );

  return (
    <header className="d-header">
      <div className="d-wrap d-header__bar">
        <a href="/" className="d-brand" aria-label={homeLabel}>
          {brand}
        </a>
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
