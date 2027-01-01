"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { SweepFace } from "./arrow";

export type NavLink = { label: string; href: string };
/** 大きな英字と日本語を並べて見せる項目。スマホのメニューとフッターで使う */
export type MenuLink = NavLink & { en: string };

type Props = {
  brand: ReactNode;
  homeLabel: string;
  nav: readonly NavLink[];
  contact: NavLink;
  menu: readonly MenuLink[];
  links: readonly NavLink[];
};

export function Header({ brand, homeLabel, nav, contact, menu, links }: Props) {
  const [pathname, setPathname] = useState("");
  const [bar, setBar] = useState({ left: 0, width: 0, on: false });
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => setPathname(window.location.pathname), []);

  // 広い画面ではメニューのボタンが消えるので、開いたまま幅が変わったら閉じる
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 60rem)");
    const onChange = () => dialog.current?.close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const close = () => dialog.current?.close();
  const moveBar = (el: HTMLElement) => setBar({ left: el.offsetLeft, width: el.offsetWidth, on: true });
  const hideBar = () => setBar((b) => ({ ...b, on: false }));

  return (
    <header className="d-header">
      <div className="d-wrap d-header__bar">
        <a href="/" className="d-brand" aria-label={homeLabel}>
          {brand}
        </a>

        <nav className="d-nav" aria-label="メインメニュー">
          {/* 指している項目の上へ滑っていく線 */}
          <span className="d-nav__bar" data-on={bar.on} style={{ "--left": `${bar.left}px`, "--width": `${bar.width}px` } as CSSProperties} aria-hidden="true" />
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="d-nav__link"
              aria-current={pathname === item.href ? "page" : undefined}
              onMouseEnter={(e) => moveBar(e.currentTarget)}
              onMouseLeave={hideBar}
              onFocus={(e) => moveBar(e.currentTarget)}
              onBlur={hideBar}
            >
              {item.label}
            </a>
          ))}
          <a href={contact.href} className="d-cta d-sweep">
            {contact.label}
            <SweepFace />
          </a>
        </nav>

        <button type="button" className="d-menu-btn" aria-label="メニューを開く" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 4.5h12M2 8h12M2 11.5h12" />
          </svg>
        </button>
      </div>

      <dialog ref={dialog} className="d-menu" aria-label="メニュー">
        <button type="button" className="d-menu-btn d-menu-btn--close" aria-label="メニューを閉じる" onClick={close}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="m3.5 3.5 9 9m0-9-9 9" />
          </svg>
        </button>
        <nav aria-label="メインメニュー">
          <ul className="d-menu__list">
            {menu.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={close}>
                  <span className="d-en-light" lang="en">
                    {item.en}
                  </span>
                  <span className="d-menu__ja">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="d-menu__links">
          {links.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={close}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </dialog>
    </header>
  );
}
