"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Brand } from "@/components/brand";
import { InstagramIcon, WhatsAppIcon } from "@/components/social-icons";
import { clinicInstagramUrl } from "@/lib/clinic";

type PublicHeaderProps = {
  whatsappUrl: string | null;
};

export function PublicHeader({ whatsappUrl }: PublicHeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const header = headerRef.current;

    if (!header) {
      throw new Error("PublicHeader requires a header element.");
    }

    const updateBorder = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 0);
    };

    updateBorder();
    window.addEventListener("scroll", updateBorder, { passive: true });
    window.addEventListener("resize", updateBorder);

    return () => {
      window.removeEventListener("scroll", updateBorder);
      window.removeEventListener("resize", updateBorder);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  return (
    <header ref={headerRef} className="public-header">
      <div className="container header-row">
        <Brand />
        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMenuOpen}
          aria-controls="public-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          id="public-navigation"
          className="public-nav"
          aria-label="Navegação principal"
          hidden={!isMenuOpen}
        >
          <Link href="/#tratamentos" onClick={() => setIsMenuOpen(false)}>
            Tratamentos
          </Link>
          <Link href="/#contato" onClick={() => setIsMenuOpen(false)}>
            Contato
          </Link>
          <section
            className="public-nav-social"
            aria-labelledby="social-menu-title"
          >
            <h2 id="social-menu-title">Redes sociais</h2>
            <div className="public-nav-social-links">
              {whatsappUrl && (
                <a
                  className="public-nav-social-link"
                  href={whatsappUrl}
                  aria-label="Entrar em contato pelo WhatsApp"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <WhatsAppIcon size={21} />
                </a>
              )}
              <a
                className="public-nav-social-link"
                href={clinicInstagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Acessar Instagram da Lumia"
                onClick={() => setIsMenuOpen(false)}
              >
                <InstagramIcon size={21} />
              </a>
            </div>
          </section>
        </nav>
      </div>
    </header>
  );
}
