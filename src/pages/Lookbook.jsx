import { useLang } from "../hooks/useLang.jsx";

export default function Lookbook() {
  const { t } = useLang();
  return <section className="page container"><h1 className="page__title">Lookbook</h1></section>;
}
