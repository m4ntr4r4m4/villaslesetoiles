import type { FactIcon } from "@/content/properties";

const paths: Record<FactIcon, React.ReactNode> = {
  area: (
    <>
      <path d="M3 3h18v18H3z" />
      <path d="M3 9h6V3M21 15h-6v6" />
    </>
  ),
  bed: (
    <>
      <path d="M2 18v-7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v7" />
      <path d="M2 18h20M6 9V6h12v3" />
    </>
  ),
  guests: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M16 5.4a3.2 3.2 0 0 1 0 5.2M17.5 14.2A6.5 6.5 0 0 1 21.5 20" />
    </>
  ),
  pool: (
    <>
      <path d="M2 17.5c1.8 0 1.8 1.5 3.7 1.5s1.8-1.5 3.6-1.5 1.8 1.5 3.7 1.5 1.8-1.5 3.7-1.5 1.8 1.5 3.3 1.5" />
      <path d="M2 12.5c1.8 0 1.8 1.5 3.7 1.5s1.8-1.5 3.6-1.5 1.8 1.5 3.7 1.5 1.8-1.5 3.7-1.5 1.8 1.5 3.3 1.5" />
      <path d="M8 11V5.5A2.5 2.5 0 0 1 10.5 3M16 11V5.5A2.5 2.5 0 0 0 13.5 3" />
    </>
  ),
  spa: (
    <>
      <path d="M12 21c0-5 3-8 8-9-1 5-4 8-8 9Z" />
      <path d="M12 21c0-5-3-8-8-9 1 5 4 8 8 9Z" />
      <path d="M12 21c0-4.5 1.4-8 3-10.5C13.4 8 12 5.5 12 3c0 2.5-1.4 5-3 7.5 1.6 2.5 3 6 3 10.5Z" />
    </>
  ),
  view: (
    <>
      <path d="M2 20h20" />
      <path d="M2 20 9 8l4.5 7" />
      <path d="m11 20 5-8 6 8" />
      <circle cx="17.5" cy="5.5" r="2" />
    </>
  ),
  staff: (
    <>
      <circle cx="12" cy="6" r="3" />
      <path d="M5 21a7 7 0 0 1 14 0" />
      <path d="M9 13.5 12 11l3 2.5" />
    </>
  ),
  bath: (
    <>
      <path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-2Z" />
      <path d="M6 12V5.5A2.5 2.5 0 0 1 10.5 4" />
      <path d="M7 19l-1 2M17 19l1 2" />
    </>
  ),
  golf: (
    <>
      <path d="M8 21V3l9 4-9 4" />
      <path d="M4 21h12" />
      <circle cx="18" cy="19" r="1.4" />
    </>
  ),
  link: (
    <>
      <path d="M3 21V10l6-4 6 4v11" />
      <path d="M15 21V10l6 4v7" />
      <path d="M3 21h18M8 21v-5h2v5" />
    </>
  ),
  gym: (
    <>
      <rect x="5" y="6.5" width="3" height="11" rx="1" />
      <rect x="16" y="6.5" width="3" height="11" rx="1" />
      <path d="M8 12h8M5 9.5H3v5h2M19 9.5h2v5h-2" />
    </>
  ),
  court: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="M12 5v14M3 9h4v6H3M21 9h-4v6h4" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  sauna: (
    <>
      <path d="M4 21h16" />
      <path d="M6 21v-8a6 6 0 0 1 12 0v8" />
      <path d="M9.5 8.5c0-1.5 1.5-2 1.5-3.5 0 1.5 1.5 2 1.5 3.5M14 8c0-1 1-1.4 1-2.4" />
    </>
  ),
};

export function FactGlyph({ name }: { name: FactIcon }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="shrink-0"
    >
      {paths[name]}
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      width="26"
      height="8"
      viewBox="0 0 26 8"
      fill="none"
      aria-hidden
      className={className}
    >
      <path
        d="M0 4h24M20.5 1 24 4l-3.5 3"
        stroke="currentColor"
        strokeWidth="1.1"
      />
    </svg>
  );
}
