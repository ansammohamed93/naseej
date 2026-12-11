import { useLang } from "../hooks/useLang.jsx";

export default function Shop() {
  const { t } = useLang();
  return <section className="page container"><h1 className="page__title">Shop</h1></section>;
}
