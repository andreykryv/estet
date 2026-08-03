"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

const navigation = [
  ["01", "До / после", "#cases"],
  ["02", "Услуги", "#services"],
  ["03", "Процесс", "#process"],
  ["04", "Оценка", "#estimate"],
  ["05", "Команда", "#team"],
  ["06", "Контроль", "#trust"],
  ["07", "Вопросы", "#questions"],
  ["08", "Контакты", "#contacts"]
] as const;

function Mark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <i />
      <b>EA+</b>
    </span>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="site-header-inner">
        <a className="site-brand" href="#top" aria-label="ЭстетАвтоПлюс — к началу страницы">
          <Mark />
          <span className="site-brand-copy">
            <strong>ESTET AUTOPLUS</strong>
            <small>ЦЕНТР ВОССТАНОВЛЕНИЯ КУЗОВА</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Основная навигация">
          {navigation.map(([number, label, href]) => (
            <a href={href} key={href}>
              <span>{number}</span>
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="header-phone" href={site.phone.href}>{site.phone.label}</a>
          <a className="header-book" href="#estimate">ЗАПИСАТЬСЯ</a>
          <button
            className="menu-trigger"
            type="button"
            aria-label="Открыть меню"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`} id="mobile-menu" aria-hidden={!menuOpen}>
        <button className="mobile-menu-backdrop" type="button" aria-label="Закрыть меню" onClick={() => setMenuOpen(false)} />
        <div className="mobile-menu-panel">
          <div className="mobile-menu-head">
            <a className="site-brand" href="#top" onClick={() => setMenuOpen(false)}>
              <Mark />
              <span className="site-brand-copy">
                <strong>ESTET AUTOPLUS</strong>
                <small>ЦЕНТР ВОССТАНОВЛЕНИЯ КУЗОВА</small>
              </span>
            </a>
            <button className="menu-close" type="button" aria-label="Закрыть меню" onClick={() => setMenuOpen(false)}>×</button>
          </div>

          <nav aria-label="Мобильная навигация">
            {navigation.map(([number, label, href]) => (
              <a href={href} key={href} onClick={() => setMenuOpen(false)}>
                <span>{number}</span>
                <strong>{label}</strong>
                <i>↗</i>
              </a>
            ))}
          </nav>

          <div className="mobile-menu-footer">
            <span>АДРЕС ЦЕНТРА</span>
            <strong>{site.address}</strong>
            <a href={site.phone.href}>{site.phone.label}</a>
            <a className="button button-primary" href="#estimate" onClick={() => setMenuOpen(false)}>Отправить фото повреждения</a>
          </div>
        </div>
      </div>
    </header>
  );
}
