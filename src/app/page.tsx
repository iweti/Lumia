import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Heart,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Brand } from "@/components/brand";
import { PageTransition } from "@/components/page-transition";
import { PublicHeader } from "@/components/public-header";
import { InstagramIcon, WhatsAppIcon } from "@/components/social-icons";
import { TreatmentCarousel } from "@/components/treatment-carousel";
import { getClinicWhatsappUrl } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

const clinicMapQuery = encodeURIComponent(
  "Avenida Othon Luiz Silveira, Jardim Rosa de França, Guarulhos, SP",
);
const clinicMapEmbedUrl =
  "https://maps.google.com/maps?q=" + clinicMapQuery + "&output=embed";
const clinicMapUrl =
  "https://www.google.com/maps/search/?api=1&query=" + clinicMapQuery;

export default function Home() {
  const whatsapp = getClinicWhatsappUrl();

  return (
    <>
      <PageTransition>
        <>
          <PublicHeader whatsappUrl={whatsapp} />
          <main id="conteudo">
            <section className="hero">
              <div className="container hero-grid">
                <div className="hero-copy" data-reveal="rise">
                  <h1>
                    Seu sorriso ainda mais
                    <br />
                    <span> bonito, saudável e confiante!</span>
                  </h1>
                  <p>Sessões pensadas e únicas para cada paciente.</p>
                  <div className="hero-links">
                    {whatsapp && (
                      <a
                        className="button social-cta whatsapp-cta"
                        href={whatsapp}
                      >
                        <WhatsAppIcon size={19} /> Falar no WhatsApp{" "}
                        <ArrowUpRight aria-hidden size={17} />
                      </a>
                    )}
                  </div>
                </div>
                <figure
                  className="hero-photo"
                  data-reveal="scale"
                  data-reveal-delay="2"
                >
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
              <div className="hero-scroll" aria-hidden="true">
                <span>Conheça nossos tratamentos</span>
                <ArrowDown className="hero-scroll-arrow" size={30} />
              </div>
            </section>

            <section
              id="tratamentos"
              className="services"
              aria-labelledby="services-title"
            >
              <div className="container">
                <div className="service-showcase">
                  <div className="service-intro" data-reveal="blur-up">
                    <h2 id="services-title" className="service-section-title">
                      Soluções completas para sua saúde e beleza.
                    </h2>
                    <p>
                      Conheça as áreas de cuidado da Lumia. Cada tratamento é
                      conversado com você e indicado após uma avaliação
                      profissional.
                    </p>
                  </div>
                  <TreatmentCarousel />
                  {whatsapp && (
                    <a
                      className="button social-cta whatsapp-cta service-whatsapp"
                      href={whatsapp}
                      data-reveal="pop"
                      data-reveal-delay="2"
                    >
                      <WhatsAppIcon size={22} />
                      Agendar avaliação pelo WhatsApp
                      <ArrowUpRight aria-hidden size={20} />
                    </a>
                  )}
                </div>
              </div>
            </section>

            <section
              id="social"
              className="social"
              aria-labelledby="social-title"
            >
              <div className="container social-grid">
                <div className="social-copy" data-reveal="from-left">
                  <p className="social-eyebrow">Conecte-se com a Lumia</p>
                  <h2 id="social-title">Conheça nossa rede social</h2>
                  <p>
                    Acompanhe dicas de saúde bucal, novidades da clínica e
                    conteúdos para inspirar o cuidado com o seu sorriso.
                  </p>
                  <a
                    className="button social-cta instagram-cta"
                    href="https://www.instagram.com/lumia_odonto/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <InstagramIcon size={19} />
                    Ir para o Instagram
                    <ArrowUpRight aria-hidden size={17} />
                  </a>
                </div>
                <div
                  className="social-card"
                  data-reveal="wipe"
                  data-reveal-delay="1"
                >
                  <div className="social-card-heading">
                    <Image
                      className="social-profile-image"
                      src="/instagram-lumia.png"
                      alt="Logotipo da Lumia Odontologia"
                      width={150}
                      height={150}
                    />
                    <div>
                      <strong>Conteúdo de quem cuida</strong>
                      <span>@lumia_odonto</span>
                    </div>
                  </div>
                  <p>
                    Um espaço para aprender, se inspirar e acompanhar de perto
                    nossas novidades.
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
                <h2 id="location-title" data-reveal="scale">
                  Onde estamos
                </h2>
                <div className="location-grid">
                  <div
                    className="location-info"
                    data-reveal="from-left"
                    data-reveal-delay="1"
                  >
                    <h3>
                      <MapPin aria-hidden size={20} />
                      Visite a Lumia
                    </h3>
                    <p>
                      Estamos no Jardim Rosa de França, em Guarulhos. Será um
                      prazer receber você.
                    </p>
                    <dl className="location-address">
                      <div data-reveal="rise">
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
                      className="button social-cta location-map-link"
                      href={clinicMapUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MapPin aria-hidden size={18} />
                      Abrir rota no Google Maps
                      <ArrowUpRight aria-hidden size={17} />
                    </a>
                  </div>
                  <iframe
                    className="location-map"
                    data-reveal="from-right"
                    title="Mapa do Google Maps — Lumia Odontologia"
                    src={clinicMapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>

            <section id="contato" className="contact">
              <div className="container contact-row">
                <div data-reveal="blur-up">
                  <h2>Fale com a Lumia</h2>
                  <p>
                    {whatsapp
                      ? "Tire suas dúvidas sobre os tratamentos e consulte horários com a equipe."
                      : "O canal de contato será divulgado em breve."}
                  </p>
                </div>
                {whatsapp && (
                  <a
                    className="button social-cta whatsapp-cta"
                    href={whatsapp}
                    data-reveal="from-right"
                    data-reveal-delay="2"
                  >
                    <WhatsAppIcon size={19} /> Falar no WhatsApp{" "}
                    <ArrowUpRight aria-hidden size={17} />
                  </a>
                )}
              </div>
            </section>
          </main>
        </>
      </PageTransition>
      <footer className="public-footer">
        <div className="container header-row">
          <Brand />
        </div>
      </footer>
    </>
  );
}
