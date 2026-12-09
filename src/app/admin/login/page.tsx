import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, LockKeyhole, Mail } from "lucide-react";
import { currentAdmin } from "@/lib/auth";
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
  if (admin) redirect("/admin");
  const error = errors.get(erro ?? "");

  return (
    <PageTransition>
      <main id="conteudo" className="login">
        <div className="login-shell">
          <div className="login-brand">
            <span className="login-mark">
              <Image
                alt=""
                src="/lumia.webp"
                width={128}
                height={128}
                loading="eager"
              />
            </span>
            <div className="login-wordmark">
              <strong>Lumia</strong>
              <span>Odontologia</span>
            </div>
          </div>
          <div className="login-content">
            <div className="login-form">
              <Link className="text-link login-back" href="/">
                <ArrowLeft size={16} aria-hidden="true" /> Voltar ao portfólio
              </Link>
              <h1>Acesso administrativo</h1>
              <p className="login-intro">Entre com a conta da clínica.</p>
              {error && (
                <p className="alert error" role="alert">
                  {error}
                </p>
              )}
              <form action="/api/session" method="post" className="fields">
                <label>
                  E-mail
                  <span className="login-field">
                    <Mail size={17} aria-hidden="true" />
                    <input
                      name="email"
                      type="email"
                      maxLength={254}
                      autoComplete="username"
                      required
                    />
                  </span>
                </label>
                <label>
                  Senha
                  <span className="login-field">
                    <LockKeyhole size={17} aria-hidden="true" />
                    <input
                      name="password"
                      type="password"
                      maxLength={72}
                      autoComplete="current-password"
                      required
                    />
                  </span>
                </label>
                <button className="button dark" type="submit">
                  Entrar <ArrowRight size={17} aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
