const PATHS = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  menu: "M4 8h16M4 16h16",
  close: "M6 6l12 12M18 6 6 18",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5",
  logout: "M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M4 12h11M11 8l4 4-4 4",
} as const;

const BRANDS = {
  facebook: "M14 9V7c0-.9.2-1.4 1.5-1.4H17V2.2C16.7 2.1 15.6 2 14.4 2 11.8 2 10 3.6 10 6.5V9H7v3.6h3V22h4v-9.4h2.9l.5-3.6H14Z",
  linkedin: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4V9.5h-.7Z",
  x: "M17.5 3h3.2l-7 8 8.2 10h-6.4l-5-6.2L4.8 21H1.6l7.5-8.6L1.2 3h6.6l4.5 5.7L17.5 3Zm-1.1 16.1h1.8L6.8 4.8H4.9l11.5 14.3Z",
} as const;

export type IconName = keyof typeof PATHS | keyof typeof BRANDS;

export default function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  const brand = name in BRANDS;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill={brand ? "currentColor" : "none"}
      stroke={brand ? "none" : "currentColor"}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={brand ? BRANDS[name as keyof typeof BRANDS] : PATHS[name as keyof typeof PATHS]} />
    </svg>
  );
}
