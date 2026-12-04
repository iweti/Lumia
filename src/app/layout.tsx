import type { Metadata } from "next";
import "@fontsource/montserrat/latin-400.css";
import "@fontsource/montserrat/latin-500.css";
import "@fontsource/montserrat/latin-600.css";
import "@fontsource/montserrat/latin-700.css";
import "@fontsource/raleway/latin-400.css";
import "@fontsource/raleway/latin-500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Lumia Odontologia", template: "%s | Lumia Odontologia" },
  description: "Conheça a Lumia Odontologia e entre em contato com a clínica.",
  icons: { icon: "/lumia.webp" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="skip" href="#conteudo">
          Ir para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
