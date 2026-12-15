import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { PageTransition } from "@/components/page-transition";
import { PublicFooter } from "@/components/public-footer";
import { PublicHeader } from "@/components/public-header";
import { WhatsAppIcon } from "@/components/social-icons";
import { getClinicWhatsappUrl } from "@/lib/whatsapp";
import { treatmentDetails } from "@/lib/treatment-details";
import { treatments } from "@/lib/treatments";

type TreatmentPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return treatments.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: TreatmentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = treatments.find((item) => item.slug === slug);

  if (!treatment) return { title: "Tratamento" };

  return {
    title: treatment.title,
    description: treatment.description,
  };
}

export default async function TreatmentPage({ params }: TreatmentPageProps) {
  const { slug } = await params;
  const treatment = treatments.find((item) => item.slug === slug);

  if (!treatment) notFound();

  const detail = treatmentDetails[treatment.slug];
  const otherTreatments = treatments.filter((item) => item.slug !== slug);
  const whatsapp = getClinicWhatsappUrl();

  return (
    <>
      <PageTransition>
        <>
          <PublicHeader whatsappUrl={whatsapp} />
          <main id="conteudo" className="treatment-page">
            <article aria-labelledby="treatment-title">
              <div className="treatment-intro">
                <div className="container treatment-container">
                  <Link
                    className="treatment-back"
                    href="/#tratamentos"
                    data-reveal="rise"
                  >
                    <ArrowLeft aria-hidden size={17} />
                    Voltar aos tratamentos
                  </Link>
                  <header className="treatment-detail">
                    <div className="treatment-detail-copy" data-reveal="rise">
                      <h1 id="treatment-title">{treatment.title}</h1>
                      <p className="treatment-description">
                        {treatment.description}
                      </p>
                      {whatsapp && (
                        <a
                          className="button social-cta whatsapp-cta treatment-whatsapp"
                          href={whatsapp}
                        >
                          <WhatsAppIcon size={19} />
                          Agendar avaliação pelo WhatsApp
                          <ArrowUpRight aria-hidden size={17} />
                        </a>
                      )}
                    </div>
                    <figure
                      className="treatment-detail-art"
                      data-reveal="scale"
                      data-reveal-delay="1"
                    >
                      <Image
                        src={`/tratamentos/${slug}.webp`}
                        alt=""
                        fill
                        sizes="(max-width: 820px) 92vw, 470px"
                      />
                    </figure>
                  </header>
                </div>
              </div>

              <section
                className="treatment-section treatment-overview"
                aria-labelledby="treatment-overview-title"
              >
                <div
                  className="container treatment-container treatment-prose"
                  data-reveal="rise"
                >
                  <h2 id="treatment-overview-title">
                    O que é e quando considerar
                  </h2>
                  {detail.overview.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section
                className="treatment-section treatment-benefits"
                aria-labelledby="treatment-benefits-title"
              >
                <div className="container treatment-container">
                  <h2 id="treatment-benefits-title" data-reveal="rise">
                    Benefícios possíveis
                  </h2>
                  <ul role="list">
                    {detail.benefits.map((benefit, index) => (
                      <li
                        key={benefit}
                        data-reveal="rise"
                        data-reveal-delay={index}
                      >
                        <Check size={22} aria-hidden />
                        <p>{benefit}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section
                className="treatment-section treatment-process"
                aria-labelledby="treatment-stages-title"
              >
                <div className="container treatment-container treatment-prose">
                  <h2 id="treatment-stages-title" data-reveal="rise">
                    Como é o tratamento
                  </h2>
                  <ol className="treatment-stages" role="list">
                    {detail.stages.map((stage, index) => (
                      <li key={stage.title} data-reveal="rise">
                        <span className="treatment-step" aria-hidden="true">
                          {index + 1}
                        </span>
                        <div>
                          <h3>{stage.title}</h3>
                          <p>{stage.description}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>

              <section
                className="treatment-section treatment-faq"
                aria-labelledby="treatment-faq-title"
              >
                <div className="container treatment-container treatment-faq-layout">
                  <h2 id="treatment-faq-title" data-reveal="rise">
                    Dúvidas frequentes
                  </h2>
                  <div className="treatment-questions">
                    {detail.questions.map(({ question, answer }) => (
                      <details key={question} data-reveal="rise">
                        <summary>
                          {question}
                          <ChevronDown size={18} aria-hidden />
                        </summary>
                        <p>{answer}</p>
                      </details>
                    ))}
                    <ul
                      className="treatment-sources"
                      aria-label="Referências"
                      data-reveal="rise"
                    >
                      {detail.sources.map(({ href, label }) => (
                        <li key={href}>
                          <a href={href}>
                            {label}
                            <ArrowUpRight size={13} aria-hidden />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            </article>

            <nav
              className="treatment-section treatment-related"
              aria-labelledby="treatment-related-title"
            >
              <div className="container treatment-container">
                <h2 id="treatment-related-title" data-reveal="rise">
                  Conhecer outros tratamentos
                </h2>
                <ul role="list">
                  {otherTreatments.map((other, index) => (
                    <li
                      key={other.slug}
                      data-reveal="rise"
                      data-reveal-delay={index % 3}
                    >
                      <Link href={`/tratamentos/${other.slug}`}>
                        <div className="treatment-related-art">
                          <Image
                            src={`/tratamentos/${other.slug}.webp`}
                            alt=""
                            fill
                            sizes="(max-width: 530px) 92vw, (max-width: 820px) 46vw, 350px"
                          />
                        </div>
                        <span>
                          {other.title}
                          <ArrowUpRight size={16} aria-hidden />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          </main>
        </>
      </PageTransition>
      <PublicFooter whatsapp={whatsapp} />
    </>
  );
}
