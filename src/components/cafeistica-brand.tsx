import logo from "@/assets/cafeistica-logo.png.asset.json";

export function Brand({ markOnly = false }: { markOnly?: boolean }) {
  return (
    <span className={markOnly ? "brand-mark" : "brand"}>
      <img src={logo.url} alt={markOnly ? "Símbolo da Cafeística" : ""} width={768} height={768} />
      {!markOnly && <span>cafeística</span>}
    </span>
  );
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M27 15.5a11 11 0 0 1-16.3 9.7L5 27l1.7-5.5A11 11 0 1 1 27 15.5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="m12 10 2 3-1.4 1.4c1 2.2 2.2 3.4 4.5 4.3l1.3-1.5 3 1.7c.2 2.5-1.8 3.1-3.4 2.7-4.2-1.1-7.6-4.4-8.7-8.4-.4-1.6.3-3.5 2.7-3.2Z"
        fill="currentColor"
      />
    </svg>
  );
}
