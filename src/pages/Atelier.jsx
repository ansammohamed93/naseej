import { useLang } from "../hooks/useLang.jsx";

export default function Atelier() {
  const { t } = useLang();
  return <section className="page container"><h1 className="page__title">Atelier</h1></section>;
}
