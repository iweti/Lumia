import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Heart,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Brand } from "@/components/brand";

export const dynamic = "force-dynamic";

const services = [
  {
    icon: ShieldCheck,
    title: "Prevenção",
    description:
      "Avaliação, limpeza e acompanhamento para manter a saúde bucal em dia.",
  },
  {
    icon: Sparkles,
    title: "Estética dental",
    description:
      "Converse com a equipe sobre opções de cuidado estético para o seu sorriso.",
  },
  {
    icon: Heart,
    title: "Cuidado restaurador",
    description:
      "Avaliação das necessidades do seu sorriso e orientação sobre as opções de tratamento.",
  },
];

export default function Home() {
  const phone = process.env.CLINIC_WHATSAPP?.trim() ?? "";
  const whatsapp = /^[1-9]\d{9,14}$/.test(phone)
    ? "https://wa.me/" + phone
    : null;

  return (
    <>
      <header className="public-header">
        <div className="container header-row">
          <Brand />
          <nav aria-label="Navegação principal">
            <a href="#tratamentos">Tratamentos</a>
            <a href="#contato">Contato</a>
          </nav>
        </div>
      </header>
      <main id="conteudo">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1>
                Seu sorriso.
                <br />
                <span>Nosso cuidado.</span>
              </h1>
              <p>
                Odontologia com escuta, atenção e um plano de cuidado para o seu
                sorriso.
              </p>
              <div className="hero-links">
                {whatsapp && (
                  <a className="button rose" href={whatsapp}>
                    <MessageCircle size={19} /> Falar no WhatsApp{" "}
                    <ArrowUpRight size={17} />
                  </a>
                )}
                <a className="text-link" href="#tratamentos">
                  Conhecer tratamentos <ArrowDown size={16} />
                </a>
              </div>
            </div>
            <figure className="hero-photo">
              <Image
                src="/consultorio.webp"
                alt="Ilustração de um consultório odontológico com iluminação quente e cadeira clara"
                fill
                preload
                sizes="(max-width: 820px) 100vw, 50vw"
              />
              <figcaption>Imagem ilustrativa</figcaption>
            </figure>
          </div>
        </section>

        <section id="tratamentos" className="services">
          <div className="container">
            <h2>Tratamentos</h2>
            <div className="service-grid">
              {services.map(({ icon: Icon, title, description }) => (
                <article key={title} className="service-card">
                  <Icon aria-hidden size={26} />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="contact">
          <div className="container contact-row">
            <div>
              <h2>Fale com a Lumia</h2>
              <p>
                {whatsapp
                  ? "Tire suas dúvidas sobre os tratamentos e consulte horários com a equipe."
                  : "O canal de contato será divulgado em breve."}
              </p>
            </div>
            {whatsapp && (
              <a className="button dark" href={whatsapp}>
                <MessageCircle size={19} /> Falar no WhatsApp{" "}
                <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        </section>
      </main>
      <footer className="public-footer">
        <div className="container header-row">
          <Brand />
          <Link href="/admin/login">Área administrativa</Link>
        </div>
      </footer>
    </>
  );
}
