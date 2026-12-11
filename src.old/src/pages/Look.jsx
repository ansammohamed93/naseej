import { useSearchParams } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import LookBoard from "../components/LookBoard.jsx";
import "../styles/pages.css";
import "../styles/look.css";

export default function Look() {
  const { t } = useLang();
  const [params] = useSearchParams();
  const initial = (params.get("look") || "").split(",").filter(Boolean);
  usePageTitle(t.look.eyebrow);

  return (
    <div className="container">
      <header className="pagehead">
        <span className="eyebrow">{t.look.eyebrow}</span>
        <h1>{t.look.title}</h1>
        <p>{t.look.subtitle}</p>
      </header>
      <LookBoard initial={initial} />
    </div>
  );
}
