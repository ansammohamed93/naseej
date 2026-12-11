// Contact icons only: the atelier's channels, no printed address block.
const items = [
  { key: "instagram", href: "https://www.instagram.com/", label: "Instagram", path: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm4.6-.9h.01" },
  { key: "mail", href: "mailto:atelier@naseej.example", label: "Email", path: "M3 6h18v12H3zM3 7l9 6 9-6" },
  { key: "phone", href: "tel:+2030000000", label: "Phone", path: "M6 3h3l2 5-2 2a11 11 0 0 0 5 5l2-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z" },
  { key: "map", href: "https://maps.google.com/?q=Raml+Station+Alexandria", label: "Map", path: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" },
];

export default function Contacts({ className = "" }) {
  return (
    <ul className={`contacts ${className}`.trim()}>
      {items.map((it) => (
        <li key={it.key}>
          <a href={it.href} aria-label={it.label} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={it.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
