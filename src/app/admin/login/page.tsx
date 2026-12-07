import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { currentAdmin } from "@/lib/auth";
import { Brand } from "@/components/brand";
import { PageTransition } from "@/components/page-transition";

export const metadata = { title: "Acesso administrativo" };
const errors = new Map([
  ["invalid", "E-mail ou senha inválidos."],
  ["limited", "Muitas tentativas. Aguarde 15 minutos e tente novamente."],
  [
    "unavailable",
    "O acesso está temporariamente indisponível. Tente novamente.",
  ],
]);

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ erro?: string }>;
}) {
  const { erro } = await searchParams;
  const admin = await currentAdmin().catch(() => null);
  if (admin) redirect("/admin/agenda");
  const error = errors.get(erro ?? "");

  return (
    <PageTransition>
      <main id="conteudo" className="login">
        <aside
          className="login-brand"
          aria-label="Lumia Odontologia"
          data-reveal="scale"
        >
          <Image alt="" src="/lumia.webp" width={205} height={205} priority />
          <span>Lumia</span>
          <small>Odontologia</small>
        </aside>
        <div className="login-content" data-reveal="from-right">
          <div className="login-form">
            <div className="login-mobile-brand">
              <Brand />
            </div>
            <Link className="text-link" href="/">
              <ArrowLeft size={17} /> Voltar ao portfólio
            </Link>
            <h1>Acesso administrativo</h1>
            <p>Entre com a conta da clínica para gerenciar os horários.</p>
            {error && (
              <p className="alert error" role="alert">
                {error}
              </p>
            )}
            <form action="/api/session" method="post" className="fields">
              <label>
                E-mail
                <input
                  name="email"
                  type="email"
                  maxLength={254}
                  autoComplete="username"
                  required
                />
              </label>
              <label>
                Senha
                <input
                  name="password"
                  type="password"
                  maxLength={72}
                  autoComplete="current-password"
                  required
                />
              </label>
              <button className="button dark" type="submit">
                Entrar <ArrowRight size={17} />
              </button>
            </form>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
