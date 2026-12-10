// رموز القطع: خط واحد رفيع، عشان اللوحة والكروت تفضل بنفس اليد.
const PATHS = {
  tee: "M8 6 12 4l4 2 4 3-2.5 3L16 11v9H8v-9l-1.5 1L4 9l4-3Z",
  shirt: "M8 6 12 4l4 2 3.5 2.5-1.8 2.6L16 10v10H8V10l-1.7 1.1L4.5 8.5 8 6Z M12 4v6 M10 7.5h4",
  blouse: "M8.5 6 12 5l3.5 1 3 2.5-1.5 3L16 11v9H8v-9l-1 1.5-1.5-3 3-2.5Z M9 6l3 4 3-4",
  knit: "M7 7 12 4.5 17 7v13H7V7Z M7 7l-2.5 4 2 1.5 M17 7l2.5 4-2 1.5 M9 10v10 M15 10v10",
  trousers: "M7 4h10l-1 16h-3.5L12 11l-.5 9H8L7 4Z M7 4h10",
  wideleg: "M7.5 4h9l1.5 16h-5L12 10l-1 10H6L7.5 4Z",
  skirt: "M9 4h6l3 16H6L9 4Z M9 4h6 M8 9h8",
  blazer: "M8 6 12 4l4 2 3 3-2 2-1-1v10H8V10l-1 1-2-2 3-3Z M12 4v4 M10 10l2 3 2-3",
  coat: "M8 5 12 4l4 1 3 4-2 1.5V21H7V10.5L5 9l3-4Z M12 4v5 M9 12h6 M10 17h4",
  sneakers: "M3 15c0-2 1.5-3 3-3l4 1 5-1 5 2v3H3v-2Z M6 12V9h2v3 M14 13h.01M17 13h.01",
  loafers: "M4 14c0-1.6 1.2-2.5 3-2.5h3.5L14 13l5 1.2V17H4v-3Z M8 11.5V9.5h3v2",
  boots: "M8 4h4v8l5 2.5V18H7V4Z M7 13h5",
  bag: "M6 8h12l-1 12H7L6 8Z M9 8V6.5a3 3 0 0 1 6 0V8",
  check: "M4.5 12.5 9 17l10-10",
  phone: "M6 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 5.2 2 2 0 0 1 6 3Z",
  chat: "M4 5h16v10.5H9.5L4 20V5Z M8.5 10.2h7",
  mail: "M3 6h18v12H3V6Z M3 7l9 6 9-6",
  plus: "M12 5v14 M5 12h14",
  minus: "M5 12h14",
  close: "M6 6l12 12 M18 6 6 18",
  arrow: "M5 12h13 M12 5.5 18.5 12 12 18.5",
  shuffle: "M4 7h4l8 10h4 M4 17h4l8-10h4 M17 4l3 3-3 3 M17 14l3 3-3 3",
  pin: "M12 21s6-6.5 6-11a6 6 0 1 0-12 0c0 4.5 6 11 6 11Z M12 10.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
  hanger: "M12 6a2 2 0 1 1 2-2 M12 6v2 M12 8 3 15h18L12 8Z",
  drag: "M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01",
  star: "M12 4l2.4 5 5.6.8-4 4 1 5.6-5-2.7-5 2.7 1-5.6-4-4 5.6-.8L12 4Z",
};

export default function Icon({ name, size = 20, stroke = 1.5, className = "" }) {
  const d = PATHS[name] || PATHS.check;
  return (
    <svg
      className={"icon " + className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
