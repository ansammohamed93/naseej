import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import Contacts from "./Contacts.jsx";

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__in">
        <div className="footer__n">
          <span className="footer__mark" aria-hidden="true" />
          <span className="footer__name">{t.footer.line}</span>
        </div>
        <nav className="footer__links">
          <Link to="/shop">{t.nav.shop}</Link>
          <Link to="/lookbook">{t.nav.lookbook}</Link>
          <Link to="/atelier">{t.nav.story}</Link>
          <Link to="/visit">{t.nav.visit}</Link>
          <Link to="/sizes">{t.nav.sizes}</Link>
        </nav>
        <Contacts />
      </div>
      <div className="container footer__base">
        <span>{t.footer.note}</span>
        <span>{year}</span>
      </div>
    </footer>
  );
}
