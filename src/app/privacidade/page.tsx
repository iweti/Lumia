import type { Metadata } from "next";
import { PageTransition } from "@/components/page-transition";
import { PublicFooter } from "@/components/public-footer";
import { PublicHeader } from "@/components/public-header";
import { clinicAddress } from "@/lib/clinic";
import { getClinicWhatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Saiba como a Lumia Odontologia trata dados pessoais no site e na agenda.",
};

export default function PrivacyPage() {
  const whatsapp = getClinicWhatsappUrl();
  const sections = [
    {
      id: "agendamentos",
      title: "Contato e agendamentos",
      content: (
        <>
          <p>
            Ao falar com a clínica pelo WhatsApp, você compartilha seu número e
            as informações que enviar na conversa. A clínica usa esses dados
            para responder à sua solicitação e organizar o atendimento. A agenda
            interna registra o nome, o telefone quando informado, a data, o
            horário e a situação do agendamento.
          </p>
          <p>
            O tratamento atende à sua solicitação e à prestação do serviço.
            Quando aplicável, os dados também podem ser usados para cumprir
            obrigações legais ou exercer direitos.
          </p>
        </>
      ),
    },
    {
      id: "documentos",
      title: "Modelos de documentos",
      content: (
        <p>
          O painel oferece modelos em branco para baixar ou imprimir e associa
          os favoritos à conta administrativa. Ao preencher um PDF no
          visualizador ou em um leitor de PDF, o conteúdo fica na cópia que for
          salva no local escolhido. O preenchimento não é enviado ao site.
        </p>
      ),
    },
    {
      id: "cookies-e-servicos-externos",
      title: "Cookies, mapa e redes sociais",
      content: (
        <>
          <p>
            O cookie de sessão mantém a pessoa autorizada conectada ao painel
            por até 24 horas. Ao sair da conta, a sessão é encerrada. O site
            também limita tentativas de login para proteger o painel.
          </p>
          <p>
            Ao carregar o mapa incorporado, o navegador se conecta ao Google
            Maps, que pode receber dados técnicos da visita, como o endereço IP.
            WhatsApp e Instagram são acessados por links e seguem suas próprias
            políticas de privacidade.
          </p>
        </>
      ),
    },
    {
      id: "compartilhamento",
      title: "Compartilhamento de dados",
      content: (
        <p>
          O acesso à agenda é restrito à área administrativa e exige login.
          Fornecedores de hospedagem, banco de dados e suporte técnico podem
          tratar dados na medida necessária para prestar seus serviços à
          clínica. Quando exigido por lei, os dados também podem ser
          compartilhados com as autoridades competentes. Se um fornecedor operar
          fora do Brasil, eventual transferência de dados deve observar as
          regras da LGPD.
        </p>
      ),
    },
    {
      id: "conservacao",
      title: "Guarda e histórico",
      content: (
        <p>
          A clínica conserva os dados pelo tempo necessário ao atendimento e à
          organização da agenda. O prazo pode ser maior quando houver obrigação
          legal ou necessidade de exercer direitos. Agendamentos cancelados
          podem continuar no histórico da clínica.
        </p>
      ),
    },
    {
      id: "seus-direitos",
      title: "Seus direitos e contato",
      content: (
        <>
          <p>
            Você pode pedir confirmação do tratamento, acesso ou correção dos
            seus dados e informações sobre compartilhamento. Nos casos previstos
            na LGPD, também pode solicitar anonimização, bloqueio, exclusão ou
            portabilidade, ou revogar o consentimento quando ele for a base do
            tratamento.
          </p>
          <address>
            Lumia Odontologia
            <br />
            {clinicAddress.street}, {clinicAddress.room}
            <br />
            {clinicAddress.city}
          </address>
          {whatsapp && (
            <p>
              Para exercer seus direitos, escreva para a clínica e informe que
              seu pedido é sobre privacidade.{" "}
              <a href={whatsapp}>Falar com a Lumia pelo WhatsApp</a>
            </p>
          )}
        </>
      ),
    },
  ];

  return (
    <>
      <PageTransition>
        <PublicHeader whatsappUrl={whatsapp} />
        <main id="conteudo" className="container legal-page">
          <h1>Política de Privacidade</h1>
          <p>
            A Lumia Odontologia é responsável pelo tratamento dos dados pessoais
            que usa para atender solicitações e organizar os agendamentos da
            clínica.
          </p>

          <nav className="legal-index" aria-labelledby="privacy-index-title">
            <h2 id="privacy-index-title">Nesta página</h2>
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
