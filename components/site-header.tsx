"use client";

import { useState } from "react";
import { navigation, site } from "@/lib/site-data";
import { BrandMark } from "./brand-mark";
import { PhoneIcon, WhatsAppIcon } from "./icons";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <BrandMark />
        <nav
          className={`main-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
          id="main-navigation"
        >
          {navigation.map((item) => (
            <a
              href={item.href}
              key={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button
            className="main-nav-chat"
            type="button"
            aria-haspopup="dialog"
            onClick={() => {
              setMenuOpen(false);
              window.dispatchEvent(new Event("laptop-guru:open-chat"));
            }}
          >
            <WhatsAppIcon /> Chat
          </button>
          <a className="mobile-menu-call" href={site.phones[0].href}>
            <PhoneIcon /> Call {site.phones[0].international}
          </a>
        </nav>
        <div className="header-actions">
          <a className="header-call" href={site.phones[0].href}>
            <PhoneIcon />
            <span className="header-call-label">Call our shop</span>
            <b>{site.phones[0].display}</b>
          </a>
          <button
            className={`menu-toggle${menuOpen ? " is-open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
