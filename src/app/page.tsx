import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Camera,
  Heart,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Brand } from "@/components/brand";
import { PublicHeader } from "@/components/public-header";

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

const clinicMapQuery = encodeURIComponent(
  "Avenida Othon Luiz Silveira, Jardim Rosa de França, Guarulhos, SP",
);
const clinicMapEmbedUrl =
  "https://maps.google.com/maps?q=" + clinicMapQuery + "&output=embed";
const clinicMapUrl =
  "https://www.google.com/maps/search/?api=1&query=" + clinicMapQuery;

export default function Home() {
  const phone = process.env.CLINIC_WHATSAPP?.trim() ?? "";
  const whatsapp = /^[1-9]\d{9,14}$/.test(phone)
    ? "https://wa.me/" + phone
    : null;

  return (
    <>
      <PublicHeader />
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

        <section
          id="social"
          className="social"
          aria-labelledby="social-title"
        >
          <div className="container social-grid">
            <div className="social-copy">
              <p className="social-eyebrow">Conecte-se com a Lumia</p>
              <h2 id="social-title">Conheça nossa rede social</h2>
              <p>
                Acompanhe dicas de saúde bucal, novidades da clínica e conteúdos
                para inspirar o cuidado com o seu sorriso.
              </p>
              <a
                className="button instagram"
                href="https://www.instagram.com/lumia_odonto/"
                target="_blank"
                rel="noreferrer"
              >
                <Camera aria-hidden size={19} />
                Ir para o Instagram
                <ArrowUpRight aria-hidden size={17} />
              </a>
            </div>
            <div className="social-card">
              <div className="social-card-heading">
                <Image
                  className="social-profile-image"
                  src="/instagram-lumia.png"
                  alt="Logotipo da Lumia Odontologia"
                  width={150}
                  height={150}
                />
                <div>
                  <strong>Conteúdo que cuida</strong>
                  <span>Inspiração para o seu dia a dia</span>
                </div>
              </div>
              <p>
                Um espaço para aprender, se inspirar e acompanhar de perto as
                novidades da Lumia.
              </p>
              <div className="social-topics">
                <div>
                  <ShieldCheck aria-hidden size={19} />
                  <span>Saúde bucal e prevenção</span>
                </div>
                <div>
                  <Heart aria-hidden size={19} />
                  <span>Dicas para o seu sorriso</span>
                </div>
                <div>
                  <Sparkles aria-hidden size={19} />
                  <span>Novidades e estética</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="localizacao"
          className="location"
          aria-labelledby="location-title"
        >
          <div className="container">
            <h2 id="location-title">Localização</h2>
            <div className="location-grid">
              <iframe
                className="location-map"
                title="Mapa do Google Maps — Lumia Odontologia"
                src={clinicMapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="location-info">
                <h3>
                  <MapPin aria-hidden size={20} />
                  Visite a Lumia
                </h3>
                <p>
                  Estamos no Jardim Rosa de França, em Guarulhos. Será um
                  prazer receber você.
                </p>
                <dl className="location-address">
                  <div>
                    <dt>Endereço</dt>
                    <dd>Avenida Othon Luiz Silveira</dd>
                  </div>
                  <div>
                    <dt>Sala e interfone</dt>
                    <dd>Sala 4 / Interfone 1</dd>
                  </div>
                  <div>
                    <dt>Bairro e cidade</dt>
                    <dd>Jardim Rosa de França, Guarulhos - SP</dd>
                  </div>
                </dl>
                <a
                  className="text-link location-map-link"
                  href={clinicMapUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Abrir rota no Google Maps
                  <ArrowUpRight aria-hidden size={17} />
                </a>
              </div>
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
