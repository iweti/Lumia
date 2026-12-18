import type { ReactNode } from "react";
import Link from "next/link";
import {
  CalendarDays,
  CalendarPlus,
  Files,
  LayoutGrid,
  LogOut,
} from "lucide-react";
import { Brand } from "@/components/brand";
import { PageTransition } from "@/components/page-transition";

export function AdminFrame({
  children,
  section,
}: {
  children: ReactNode;
  section: "menu" | "agenda" | "agendamento" | "documentos";
}) {
  return (
    <PageTransition>
      <div className={section === "menu" ? "admin-menu-shell" : "admin-shell"}>
        <header className="admin-header">
          <div className="container header-row">
            <Brand />
            <nav className="admin-navigation" aria-label="Navegação do painel">
              {(
                [
                  ["menu", "/admin", "Menu", LayoutGrid],
                  ["agenda", "/admin/agenda", "Calendário", CalendarDays],
                  [
                    "agendamento",
                    "/admin/agendamento",
                    "Agendar",
                    CalendarPlus,
                  ],
                  ["documentos", "/admin/documentos", "Modelos", Files],
                ] as const
              ).map(([key, href, label, Icon]) => (
                <Link
                  key={key}
                  href={href}
                  aria-current={section === key ? "page" : undefined}
                >
                  <Icon size={16} aria-hidden="true" />
                  {label}
                </Link>
              ))}
            </nav>
            <form method="post" action="/api/session/logout">
              <button className="button outline" type="submit">
                Sair <LogOut size={17} aria-hidden="true" />
              </button>
            </form>
          </div>
        </header>
        <main
          id="conteudo"
          className={
            section === "menu"
              ? "container admin-content admin-home"
              : "container admin-content"
          }
        >
          {children}
        </main>
      </div>
    </PageTransition>
  );
}

export function AdminTitle({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="admin-title">
      <span className="admin-symbol" aria-hidden="true">
        {icon}
      </span>
      <div>{children}</div>
    </div>
  );
}
