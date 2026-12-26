import { site } from "@/lib/site-data";
import { PhoneIcon, WhatsAppIcon } from "./icons";

export function MobileContactBar() {
  return (
    <div className="mobile-contact-bar" aria-label="Quick contact">
      <a className="mobile-contact-call" href={site.phones[0].href}>
        <PhoneIcon />
        Call
      </a>
      <a
        className="mobile-contact-whatsapp"
        href={site.whatsapp.href}
        target="_blank"
        rel="noreferrer"
      >
        <WhatsAppIcon />
        WhatsApp
      </a>
    </div>
  );
}
