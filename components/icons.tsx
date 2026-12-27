import type { ServiceIconName } from "@/lib/site-data";

export function AccountIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="account-mark"
      fill="none"
    >
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </svg>
  );
}

export function ServiceIcon({ kind }: { kind: ServiceIconName }) {
  const shared = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.7,
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className="service-icon"
      {...shared}
    >
      {(kind === "chip" || kind === "board") &&
        (kind === "chip" ? (
          <>
            <rect x="13" y="13" width="22" height="22" rx="4" />
            <path d="M19 19h10v10H19zM19 7v6m10-6v6m-10 22v6m10-6v6M7 19h6m-6 10h6m22-10h6m-6 10h6" />
          </>
        ) : (
          <>
            <rect x="9" y="10" width="30" height="28" rx="4" />
            <path d="M16 17h8v7h-8zm14 0h3m-3 5h3M16 30h3m5 0h9m-21-13h-2m2 7h-2m2 6h-2" />
          </>
        ))}
      {kind === "display" && (
        <>
          <rect x="8" y="10" width="32" height="23" rx="3" />
          <path d="M18 39h12m-6-6v6" />
        </>
      )}
      {kind === "keyboard" && (
        <>
          <rect x="7" y="13" width="34" height="23" rx="4" />
          <path d="M13 20h.01m5 0h.01m5 0h.01m5 0h.01m5 0h.01M13 26h.01m5 0h.01m5 0h.01m5 0h.01m5 0h.01m-19 5h14" />
        </>
      )}
      {(kind === "battery" || kind === "adapter") && (
        <>
          <rect x="9" y="15" width="29" height="19" rx="3" />
          <path d="M38 21h3v7h-3M24 19l-6 7h6l-1 5 7-8h-6z" />
        </>
      )}
      {(kind === "laptop" || kind === "upgrade") && (
        <>
          <rect x="11" y="10" width="26" height="20" rx="2" />
          <path d="M7 36h34l-3-6H10z" />
          {kind === "upgrade" && <path d="m21 20 3-4 3 4m-3-4v8" />}
        </>
      )}
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="contact-mark whatsapp-mark"
      fill="none"
    >
      <path
        d="M20.5 11.8a8.5 8.5 0 0 1-12.5 7.5L4 20l.8-4.1a8.5 8.5 0 1 1 15.7-4.1Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 8.1c.2-.4.4-.5.7-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 2 .2.1.5.1.7-.1l.8-.9c.2-.2.4-.2.7-.1l1.7.8c.3.1.4.3.4.5 0 .3-.1 1.1-.7 1.6-.6.6-1.4.8-2.1.7-.8-.1-1.8-.5-3-1.5-1.4-1.2-2.3-2.6-2.6-3.3-.3-.7-.6-1.8-.1-2.8.2-.4.3-.6.5-.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="contact-mark phone-mark"
      fill="none"
    >
      <path
        d="m7.1 3 3.2-.7 2 4.8-2.1 1.6a15 15 0 0 0 5.1 5.1l1.6-2.1 4.8 2-.7 3.2c-.3 1.1-1.4 1.8-2.5 1.6C10 17.2 6.8 14 5.5 7.5 5.3 6.4 6 5.3 7.1 5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
