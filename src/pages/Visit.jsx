import { useLang } from "../hooks/useLang.jsx";

export default function Visit() {
  const { t } = useLang();
  return <section className="page container"><h1 className="page__title">Visit</h1></section>;
}
