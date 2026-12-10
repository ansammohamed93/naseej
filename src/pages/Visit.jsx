import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Icon from "../components/Icons.jsx";
import { site } from "../content/site.js";
import Reveal from "../components/Reveal.jsx";
import "../styles/pages.css";

export default function Visit() {
  const { t } = useLang();
  const v = t.visit;
  usePageTitle(v.title);

  return (
    <div className="container">
      <header className="pagehead">
        <span className="eyebrow">{v.eyebrow}</span>
        <h1>{v.title}</h1>
        <p>{v.text}</p>
      </header>

      <div className="visit">
        <Reveal>
          <div className="visit__card">
            <h2>{v.addressTitle}</h2>
            <p>{site.address}</p>
            <a className="btn btn--ghost visit__cta" href={site.mapUrl} target="_blank" rel="noopener noreferrer">
              {v.mapCta}
            </a>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="visit__card">
            <h2>{v.hoursTitle}</h2>
            {v.hours.map((h) => (
              <div className="visit__row" key={h.days}>
                <span>{h.days}</span>
                <strong dir="auto">{h.time}</strong>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="visit__card">
            <h2>{v.phoneTitle}</h2>
            <div className="visit__icons">
              <a className="visit__icon" href={site.phoneHref} aria-label={t.common.call}>
                <Icon name="phone" size={18} />
              </a>
              <a className="visit__icon" href={"https://wa.me/" + site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={t.common.whatsapp}>
                <Icon name="chat" size={18} />
              </a>
              <a className="visit__icon" href={"mailto:" + site.email} aria-label={t.common.email}>
                <Icon name="mail" size={18} />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="visit__card">
            <h2>{v.whatsappTitle}</h2>
            <p>{v.whatsappText}</p>
            <a className="btn btn--primary visit__cta" href={"https://wa.me/" + site.whatsapp} target="_blank" rel="noopener noreferrer">
              {v.cta}
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
