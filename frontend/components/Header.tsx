"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

const navigation = [
  ["Наши работы", "#cases"],
  ["Услуги", "#services"],
  ["Отзывы", "#reviews"],
  ["Контакты", "#contacts"]
] as const;

function Brand() {
  return (
    <>
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" role="presentation">
          <path d="M5.5 25.5 25.5 5.5" />
          <path d="M7.5 21.5h8.7" />
        </svg>
      </span>
      <span className="site-brand-word" aria-hidden="true">
        <b>Эстет</b><em>Авто</em><b>Плюс</b>
      </span>
    </>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.4 4.1 17.8 18c-.2 1-.8 1.2-1.6.8l-4-3-1.9 1.8c-.2.2-.4.4-.8.4l.3-4.1 7.4-6.7c.3-.3-.1-.5-.5-.2l-9.1 5.7-3.9-1.2c-.9-.3-.9-.9.2-1.3L19.2 3.3c.7-.3 1.4.2 1.2.8Z" fill="currentColor" />
    </svg>
  );
}

function ViberIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.3 5.1c.5-.4 1-.5 1.4-.2l1.5 2.1c.3.4.3.9 0 1.3l-.8 1.1c-.2.3-.1.7.1 1 .7 1 1.6 1.9 2.7 2.7.3.2.7.2 1 0l1.1-.8c.4-.3.9-.3 1.3 0l2.1 1.5c.4.3.4.9.2 1.4-.5 1-1.5 1.7-2.7 1.8-2.3.2-5.3-1.4-7.6-3.7C5.3 11 3.7 8 3.9 5.7c.1-1.2.8-2.2 1.8-2.7.5-.2 1.1-.2 1.4.2l.2.3" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.4 4.4c2.7.5 4.8 2.6 5.3 5.3M13.7 7.1c1.3.3 2.3 1.3 2.6 2.6" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7.2 3.8 9.8 7c.35.43.38 1.03.08 1.5l-1.25 1.92a14.7 14.7 0 0 0 4.94 4.94l1.92-1.25c.47-.3 1.07-.27 1.5.08l3.2 2.6c.48.4.63 1.07.35 1.63l-.82 1.64c-.36.72-1.08 1.18-1.88 1.18C9.5 21.24 2.76 14.5 2.76 6.17c0-.8.46-1.52 1.18-1.88l1.64-.82c.56-.28 1.23-.13 1.62.33Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#top");

  useEffect(() => {
    const sections = navigation
      .map(([, href]) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveHref(`#${visible.target.id}`);
      },
      { rootMargin: "-25% 0px -62%", threshold: [0.01, 0.2, 0.5] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const hours = site.hours.split(";")[0];

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="site-brand" href="#top" aria-label={`${site.brand} — к началу страницы`}><Brand /></a>

        <nav className="desktop-nav" aria-label="Основная навигация">
          {navigation.map(([label, href]) => (
            <a className={activeHref === href ? "is-active" : ""} href={href} key={href}>{label}</a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="header-messengers" aria-label="Мессенджеры">
            <a className="header-messenger header-messenger-telegram" href={site.telegramUrl} aria-label="Написать в Telegram"><TelegramIcon /></a>
            <a className="header-messenger header-messenger-viber" href={site.viberUrl} aria-label="Написать в Viber"><ViberIcon /></a>
          </div>

          <div className="header-contact">
            <a className="header-phone" href={site.phones[0].href}>{site.phones[0].label}</a>
            <small>{hours}</small>
          </div>

          <a className="header-book" href={site.phones[0].href} aria-label="Позвонить для консультации">
            <PhoneIcon />
            <span>Консультация</span>
          </a>

          <button
            className="menu-trigger"
            type="button"
            aria-label="Открыть меню"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <span /><span />
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`} id="mobile-menu" aria-hidden={!menuOpen}>
        <button className="mobile-menu-backdrop" type="button" aria-label="Закрыть меню" onClick={closeMenu} />
        <div className="mobile-menu-panel" role="dialog" aria-modal="true" aria-label="Навигация">
          <div className="mobile-menu-head">
            <a className="site-brand" href="#top" onClick={closeMenu}><Brand /></a>
            <button className="menu-close" type="button" aria-label="Закрыть меню" onClick={closeMenu}>×</button>
          </div>
          <nav aria-label="Мобильная навигация">
            {navigation.map(([label, href], index) => (
              <a href={href} key={href} onClick={closeMenu}>
                <span>{String(index + 1).padStart(2, "0")}</span><strong>{label}</strong><i aria-hidden="true">↗</i>
              </a>
            ))}
          </nav>
          <div className="mobile-menu-footer">
            <span>КУЗОВНОЙ ЦЕНТР</span>
            <strong>{site.brand}</strong>
            <a href={site.phones[0].href}>{site.phones[0].label}</a>
            <a className="button button-primary" href="#estimate" onClick={closeMenu}>Рассчитать стоимость по фото</a>
          </div>
        </div>
      </div>
    </header>
  );
}
