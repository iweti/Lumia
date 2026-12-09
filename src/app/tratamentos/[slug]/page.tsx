import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/brand";
import { PageTransition } from "@/components/page-transition";
import { PublicHeader } from "@/components/public-header";
import { WhatsAppIcon } from "@/components/social-icons";
import { getClinicWhatsappUrl } from "@/lib/whatsapp";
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

  const Icon = treatment.icon;
  const whatsapp = getClinicWhatsappUrl();

  return (
    <>
      <PageTransition>
        <>
          <PublicHeader whatsappUrl={whatsapp} />
          <main id="conteudo" className="treatment-page">
            <div className="container">
              <Link
                className="treatment-back"
                href="/#tratamentos"
                data-reveal="from-left"
              >
                <ArrowLeft aria-hidden size={17} />
                Voltar aos tratamentos
              </Link>
              <article className="treatment-detail">
                <div className="treatment-detail-copy" data-reveal="from-left">
                  <p className="treatment-eyebrow">Tratamento Lumia</p>
                  <h1>{treatment.title}</h1>
                  <p className="treatment-description">
                    {treatment.description}
                  </p>
                  <p className="treatment-note">
                    A indicação e o plano de cuidado são definidos
                    individualmente após uma avaliação profissional.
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
                <div
                  className="treatment-detail-art"
                  aria-hidden="true"
                  data-reveal="scale"
                  data-reveal-delay="1"
                >
                  <span>
                    <Icon size={64} strokeWidth={1.4} />
                  </span>
                </div>
              </article>
            </div>
          </main>
        </>
      </PageTransition>
      <footer className="public-footer">
        <div className="container header-row">
          <Brand />
          <Link href="/admin/login">Área administrativa</Link>
        </div>
      </footer>
    </>
  );
}
