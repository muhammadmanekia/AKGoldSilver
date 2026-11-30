// Inline SVG icons (no icon package). All use currentColor.
type IconProps = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function PinIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

export function CalendarIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" />
    </svg>
  );
}

export function CheckCircleIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M22 11.1V12a10 10 0 1 1-5.9-9.1" />
      <path d="m9 11 3 3L22 4" />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg {...base} strokeWidth={3} className={className}>
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}

export function TruckIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M1 3h15v13H1zM16 8h4l3 3v5h-7" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  );
}

export function HandshakeIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="m11 17 2 2a1 1 0 0 0 3-3M14 14l2.5 2.5a1 1 0 0 0 3-3L15 9l-3 .5-3.5-3L3 12l5 5a1 1 0 0 0 3-3" />
      <path d="m21 11 1.5-1.5M3 12l-1.5-1.5" />
    </svg>
  );
}

export function DiamondIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6 3h12l4 6-10 13L2 9Z" />
      <path d="M11 3 8 9l4 13 4-13-3-6M2 9h20" />
    </svg>
  );
}

export function PeopleIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </svg>
  );
}

export function ThumbsUpIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M7 10v12M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.5l-2 8A2 2 0 0 1 17.8 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9Z" />
    </svg>
  );
}

export function StarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z" />
    </svg>
  );
}

export function GoogleGIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className}>
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.9 2.4 30.4 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5Z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.5-4.7 7.2l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.6Z" />
      <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1Z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48Z" />
    </svg>
  );
}

export function MapPinMarker() {
  return (
    <svg width="32" height="42" viewBox="0 0 32 42" aria-hidden>
      <path d="M16 0C7.2 0 0 7 0 15.7 0 27.5 16 42 16 42s16-14.5 16-26.3C32 7 24.8 0 16 0Z" fill="#BFA15A" />
      <circle cx="16" cy="15.5" r="6" fill="#090909" />
    </svg>
  );
}

// Solid glyphs from the live site (100x100 viewBox, filled)
export function PinSolidIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden className={className}>
      <path d="m52.895 6.8633c23.875 1.9414 35.98 30.004 22.395 49.73-6.293 9.1406-18.98 27.539-25.289 36.66-6.3125-9.1406-18.996-27.504-25.289-36.656-15.188-21.676 1.8398-52.594 28.184-49.734zm-16.605 30.848v0.003906c0.066407 7.5234 6.1836 13.59 13.711 13.59s13.645-6.0664 13.711-13.59c-0.066407-7.5273-6.1836-13.59-13.711-13.59s-13.645 6.0625-13.711 13.59z" />
    </svg>
  );
}

export function PhoneSolidIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden className={className}>
      <path fillRule="evenodd" d="m12.484 32.73c-0.47266-8.5312 11.535-25.57 16.246-18.641 0.015625 0.019531 0.027343 0.039062 0.039062 0.058594l9.8242 15.809c0.12891 0.21094 1.0703 2 1.1172 2.2422 0.76172 4.0547-3.2539 7.9336-6.3008 12.41-0.38281 0.5625-0.71484 1.4961-0.37891 2.0859 2.7227 4.7461 5.1758 7.6602 8.8945 11.379s6.6328 6.1719 11.379 8.8945c0.58984 0.33984 1.5234 0.003906 2.0859-0.37891 4.4766-3.043 8.3594-7.0625 12.41-6.3008 0.24219 0.046876 2.0352 0.98438 2.2422 1.1172l15.809 9.8242c0.023438 0.011719 0.039063 0.023437 0.058594 0.039062 6.9297 4.7109-10.109 16.719-18.641 16.242-12.352-0.6875-25.703-8.207-36.141-18.645-10.438-10.43-17.957-23.781-18.645-36.137z" />
    </svg>
  );
}

export function GoldBarsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M8.2 4h7.6l2 6H6.2zM3.2 12h7.6l2 6H1.2zM13.2 12h7.6l2 6h-11.6z" />
    </svg>
  );
}
