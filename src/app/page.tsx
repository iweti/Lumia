import Image from "next/image";
import {
  ArrowUpRight,
  Heart,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PageTransition } from "@/components/page-transition";
import { ClinicGallery } from "@/components/clinic-gallery";
import { HeroScrollLink } from "@/components/hero-scroll-link";
import { PublicFooter } from "@/components/public-footer";
import { PublicHeader } from "@/components/public-header";
import { InstagramIcon, WhatsAppIcon } from "@/components/social-icons";
import { TreatmentCarousel } from "@/components/treatment-carousel";
import { getClinicWhatsappUrl } from "@/lib/whatsapp";
import {
  clinicAddress,
  clinicInstagramUrl,
  clinicMapEmbedUrl,
  clinicMapUrl,
  dentistProfile,
} from "@/lib/clinic";

export const dynamic = "force-dynamic";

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
              <HeroScrollLink />
            </section>

            <section
              id="sobre-a-doutora"
              className="dentist-profile"
              aria-labelledby="dentist-name"
            >
              <div className="container dentist-profile-layout">
                <div className="dentist-profile-copy">
                  <p className="dentist-intro">Sobre a doutora</p>
                  <h2 id="dentist-name">{dentistProfile.name}</h2>
                  <p className="dentist-credentials">
                    {dentistProfile.credentials}
                  </p>
                  {dentistProfile.biography && (
                    <p className="dentist-biography">
                      {dentistProfile.biography}
                    </p>
                  )}
                </div>
                <div className="dentist-portrait">
                  {dentistProfile.portraitSrc && (
                    <Image
                      src={dentistProfile.portraitSrc}
                      alt={`Retrato da ${dentistProfile.name}`}
                      fill
                      sizes="(max-width: 680px) 85vw, (max-width: 1100px) 44vw, 480px"
                    />
                  )}
                </div>
              </div>
            </section>

            <section
              id="tratamentos"
              className="services"
              tabIndex={-1}
              aria-labelledby="services-title"
            >
              <div className="container">
                <div className="service-showcase">
                  <div className="service-intro" data-reveal="blur-up">
                    <h2 id="services-title" className="service-section-title">
                      Soluções completas para sua saúde&nbsp;e&nbsp;beleza.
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
              id="nosso-espaco"
              className="clinic-space"
              aria-labelledby="space-title"
            >
              <div className="container">
                <h2 id="space-title" data-reveal="rise">
                  Conheça nosso espaço
                </h2>
                <ClinicGallery
                  photos={[
                    {
                      src: "/consultorio.webp",
                      alt: "Ilustração de um consultório odontológico com iluminação quente e cadeira clara",
                      caption: "Imagem ilustrativa",
                    },
                    {
                      src: "/recepcao-ilustrativa.webp",
                      alt: "Ilustração de uma recepção odontológica com bancada clara e parede de madeira",
                      caption: "Imagem ilustrativa",
                    },
                  ]}
                />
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
                  <h2 id="social-title">Acompanhe a Lumia no Instagram</h2>
                  <p>
                    Acompanhe dicas de saúde bucal, novidades da clínica e
                    conteúdos para inspirar o cuidado com o seu sorriso.
                  </p>
                  <a
                    className="button social-cta instagram-cta"
                    href={clinicInstagramUrl}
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
                      <strong>@lumia_odonto</strong>
                      <span>Conteúdo de quem cuida</span>
                    </div>
                    <InstagramIcon size={22} />
                  </div>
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
                        <dd>{clinicAddress.street}</dd>
                      </div>
                      <div>
                        <dt>Sala e interfone</dt>
                        <dd>{clinicAddress.room}</dd>
                      </div>
                      <div>
                        <dt>Bairro e cidade</dt>
                        <dd>{clinicAddress.city}</dd>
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
      <PublicFooter whatsapp={whatsapp} />
    </>
  );
}
