import { useLang } from "../hooks/useLang.jsx";

export default function Piece() {
  const { t } = useLang();
  return <section className="page container"><h1 className="page__title">Piece</h1></section>;
}
