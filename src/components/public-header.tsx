"use client";

import { useEffect, useRef } from "react";
import { Brand } from "@/components/brand";

export function PublicHeader() {
  const headerRef = useRef<HTMLElement>(null);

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

  return (
    <header ref={headerRef} className="public-header">
      <div className="container header-row">
        <Brand />
        <nav aria-label="Navegação principal">
          <a href="#tratamentos">Tratamentos</a>
          <a href="#contato">Contato</a>
        </nav>
      </div>
    </header>
  );
}
