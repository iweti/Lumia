import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, LogOut } from "lucide-react";
import { Brand } from "@/components/brand";
import { PageTransition } from "@/components/page-transition";

export function AdminFrame({
  children,
  home = false,
}: {
  children: ReactNode;
  home?: boolean;
}) {
  return (
    <PageTransition>
      <div className="admin-shell">
        <header className="admin-header">
          <div className="container header-row">
            <Brand />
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
            home
              ? "container admin-content admin-home"
              : "container admin-content"
          }
        >
          {!home && (
            <Link className="text-link admin-back" href="/admin">
              <ArrowLeft size={17} aria-hidden="true" /> Voltar ao menu
            </Link>
          )}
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
