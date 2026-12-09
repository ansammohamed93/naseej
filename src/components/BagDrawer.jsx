import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { useBag } from "../hooks/useBag.jsx";
import { site } from "../content/site.js";
import { money } from "../lib/money.js";
import Icon from "./Icons.jsx";
import "../styles/bag.css";

export default function BagDrawer() {
  const { t } = useLang();
  const b = t.bag;
  const bag = useBag();
  const { open, setOpen } = bag;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, setOpen]);

  if (!open) return null;

  const order = () => {
    const lines = [b.whatsappIntro];
    bag.lines.forEach((l) => {
      lines.push("- " + l.label + " · " + l.size + " · " + money(l.price * l.qty) + " " + t.common.currency);
    });
    lines.push(b.whatsappTotal + ": " + money(bag.total) + " " + t.common.currency);
    return "https://wa.me/" + site.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
  };

  return (
    <div className="bag" role="dialog" aria-modal="true" aria-label={b.title}>
      <button type="button" className="bag__scrim" onClick={() => setOpen(false)} aria-label={b.close} />
      <aside className="bag__panel">
        <header className="bag__head">
          <h2>{b.title}</h2>
          <button type="button" className="bag__close" onClick={() => setOpen(false)} aria-label={b.close}>
            <Icon name="close" size={18} />
          </button>
        </header>

        {bag.lines.length === 0 ? (
          <div className="bag__empty">
            <p className="bag__empty-title">{b.empty}</p>
            <p>{b.emptyText}</p>
            <Link to="/shop" className="btn btn--primary" onClick={() => setOpen(false)}>{b.emptyCta}</Link>
          </div>
        ) : (
          <>
            <ul className="bag__lines">
              {bag.lines.map((l) => (
                <li key={l.key}>
                  <span className="bag__label">
                    <strong>{l.label}</strong>
                    <small>{b.size} {l.size}</small>
                  </span>
                  <span className="bag__qty">
                    <button type="button" onClick={() => bag.bump(l.key, -1)} aria-label={b.decrease}><Icon name="minus" size={13} /></button>
                    <span dir="ltr">{l.qty}</span>
                    <button type="button" onClick={() => bag.bump(l.key, 1)} aria-label={b.increase}><Icon name="plus" size={13} /></button>
                  </span>
                  <span className="bag__price" dir="auto">{money(l.price * l.qty)}</span>
                  <button type="button" className="bag__remove" onClick={() => bag.remove(l.key)} aria-label={b.remove}>
                    <Icon name="close" size={13} />
                  </button>
                </li>
              ))}
            </ul>

            <dl className="bag__sum">
              <div>
                <dt>{b.subtotal}</dt>
                <dd dir="auto">{money(bag.total)} <i>{t.common.currency}</i></dd>
              </div>
            </dl>
            <p className="bag__note">{b.shippingNote}</p>
            <a className="btn btn--primary bag__checkout" href={order()} target="_blank" rel="noopener noreferrer">
              {b.checkout}
            </a>
            <button type="button" className="bag__clear" onClick={bag.clear}>{t.look.clear}</button>
          </>
        )}
      </aside>
    </div>
  );
}
