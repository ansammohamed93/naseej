import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { useTheme } from "../hooks/useTheme.jsx";
import { useScrolled } from "../hooks/useScrolled.js";

const ROUTES = [
  ["home", "/"], ["shop", "/shop"], ["lookbook", "/lookbook"],
  ["story", "/atelier"], ["visit", "/visit"], ["sizes", "/sizes"],
];

export default function Header() {
  const { t, isAr, toggle } = useLang();
  const { isDark, toggle: toggleTheme } = useTheme();
  const scrolled = useScrolled(16);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { pathname } = useLocation();
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e) => { if (e.key === "Escape") close(); };
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) close(); };
    window.addEventListener("scroll", close, { passive: true });
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("scroll", close);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`header ${scrolled ? "is-solid" : ""} ${overHero ? "is-over" : ""}`.trim()} ref={ref}>
      <div className="container header__in">
        <Link to="/" className="header__brand" onClick={() => setOpen(false)}>
          <span className="header__mark" aria-hidden="true" />
          <span className="header__name">
            <strong>{t.brand.name}</strong>
            <small>{t.brand.small}</small>
          </span>
        </Link>

        <nav className={`header__nav ${open ? "is-open" : ""}`}>
          {ROUTES.map(([key, to]) => (
            <NavLink key={key} to={to} end={to === "/"} className="header__link" onClick={() => setOpen(false)}>
              {t.nav[key]}
            </NavLink>
          ))}
        </nav>

        <div className="header__tools">
          <button className="tool tool--icon" onClick={toggleTheme} aria-label="Theme">
            {isDark ? "☾" : "☀"}
          </button>
          <button className="tool" onClick={toggle}>{isAr ? "English" : "عربي"}</button>
          <button className={`header__burger ${open ? "is-open" : ""}`} onClick={() => setOpen((v) => !v)} aria-label="Menu" aria-expanded={open}>
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
