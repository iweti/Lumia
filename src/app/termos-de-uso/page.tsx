import type { Metadata } from "next";
import Link from "next/link";
import { PageTransition } from "@/components/page-transition";
import { PublicFooter } from "@/components/public-footer";
import { PublicHeader } from "@/components/public-header";
import { clinicAddress } from "@/lib/clinic";
import { getClinicWhatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description:
    "Conheça as condições de uso do site da Lumia Odontologia, os canais de contato e como funciona o agendamento.",
};

export default function TermsOfUsePage() {
  const whatsapp = getClinicWhatsappUrl();
  const sections = [
    {
      id: "site-e-atendimento",
      title: "Site e atendimento odontológico",
      content: (
        <>
          <p>
            O site da Lumia Odontologia apresenta a clínica, os tratamentos e os
            canais de atendimento. As descrições ajudam você a conhecer os
            serviços antes da consulta.
          </p>
          <p>
            Diagnósticos, prescrições e indicações de tratamento dependem de
            avaliação individual pela dentista. O plano de tratamento, os riscos
            e as alternativas são discutidos durante o atendimento.
          </p>
        </>
      ),
    },
    {
      id: "agendamentos",
      title: "Agendamentos e contratação",
      content: (
        <>
          <p>
            Para solicitar, remarcar ou cancelar uma consulta, fale com a
            clínica{" "}
            {whatsapp ? (
              <a href={whatsapp}>pelo WhatsApp</a>
            ) : (
              <Link href="/#localizacao">pelos canais informados no site</Link>
            )}
            . A solicitação está sujeita à disponibilidade, e o horário fica
            reservado após a confirmação da clínica.
          </p>
          <p>
            A contratação de tratamentos é combinada diretamente com a clínica,
            que informa o orçamento, as condições de pagamento e as condições do
            atendimento antes da contratação.
          </p>
        </>
      ),
    },
    {
      id: "uso-do-site-e-do-painel",
      title: "Uso do site e do painel",
      content: (
        <>
          <p>
            Use os canais de contato para se comunicar com a clínica e forneça
            informações corretas para que ela possa atender sua solicitação.
            Preserve a segurança do site e dos dados de outras pessoas.
            Tentativas de acesso sem autorização, fraude e spam são usos
            indevidos.
          </p>
          <p>
            O painel é restrito a pessoas autorizadas pela Lumia. Nele, a
            clínica organiza a agenda e consulta o catálogo de modelos em
            branco. Quem tem acesso deve proteger suas credenciais e comunicar à
            clínica qualquer suspeita de acesso indevido.
          </p>
        </>
      ),
    },
    {
      id: "uso-dos-conteudos",
      title: "Uso dos conteúdos",
      content: (
        <p>
          Textos, imagens, identidade visual e materiais do site devem ser
          utilizados com respeito aos direitos de seus titulares. Para
          reproduzir materiais em publicidade, publicações ou outros sites,
          obtenha as autorizações aplicáveis, observadas as permissões previstas
          em lei.
        </p>
      ),
    },
    {
      id: "servicos-externos",
      title: "Serviços externos e disponibilidade",
      content: (
        <>
          <p>
            O site usa serviços como WhatsApp, Instagram e Google Maps para
            contato, redes sociais e localização. Ao usar essas plataformas,
            aplicam-se também os termos e políticas de cada serviço.
          </p>
          <p>
            O site pode passar por manutenção ou ficar temporariamente
            indisponível. Se tiver dificuldade para acessar uma informação ou
            confirmar um horário, procure a clínica pelos canais de atendimento.
          </p>
        </>
      ),
    },
    {
      id: "privacidade",
      title: "Privacidade",
      content: (
        <p>
          A <Link href="/privacidade">Política de Privacidade</Link> explica
          como a Lumia trata os dados usados no contato e na agenda, como
          funcionam os cookies e como exercer seus direitos.
        </p>
      ),
    },
    {
      id: "atualizacoes-e-contato",
      title: "Atualizações e contato",
      content: (
        <>
          <p>
            A Lumia poderá atualizar estes termos quando o funcionamento do site
            ou os canais de atendimento mudarem. A versão atual estará
            disponível nesta página. Os direitos do paciente previstos em lei e
            as condições já acordadas com a clínica continuam aplicáveis.
          </p>
          <p>
            Em caso de dúvida sobre o site ou sobre estes termos,{" "}
            {whatsapp ? (
              <a href={whatsapp}>fale com a Lumia pelo WhatsApp</a>
            ) : (
              <Link href="/#localizacao">
                consulte a localização da clínica
              </Link>
            )}
            .
          </p>
          <address>
            Lumia Odontologia
            <br />
            {clinicAddress.street}, {clinicAddress.room}
            <br />
            {clinicAddress.city}
          </address>
        </>
      ),
    },
  ];

  return (
    <>
      <PageTransition>
        <PublicHeader whatsappUrl={whatsapp} />
        <main id="conteudo" className="container legal-page">
          <h1>Termos de Uso</h1>
          <p>
            Estes termos explicam como usar o site da Lumia Odontologia,
            solicitar uma consulta e entrar em contato com a clínica.
          </p>

          <nav className="legal-index" aria-labelledby="terms-index-title">
            <h2 id="terms-index-title">Nesta página</h2>
            <ul>
              {sections.map(({ id, title }) => (
                <li key={id}>
                  <a href={`#${id}`}>{title}</a>
                </li>
              ))}
            </ul>
          </nav>

          {sections.map(({ id, title, content }) => (
            <section key={id} id={id} aria-labelledby={`${id}-titulo`}>
              <h2 id={`${id}-titulo`}>{title}</h2>
              {content}
            </section>
          ))}
        </main>
      </PageTransition>
      <PublicFooter whatsapp={whatsapp} />
    </>
  );
}
