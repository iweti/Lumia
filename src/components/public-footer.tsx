import Link from "next/link";
import { MapPin } from "lucide-react";
import { Brand } from "@/components/brand";
import { InstagramIcon, WhatsAppIcon } from "@/components/social-icons";
import {
  clinicAddress,
  clinicInstagramUrl,
  clinicMapUrl,
  dentistProfile,
} from "@/lib/clinic";
import { treatments } from "@/lib/treatments";

export function PublicFooter({ whatsapp }: { whatsapp: string | null }) {
  const phone = whatsapp?.split("/").at(-1);
  const brazilianPhone = phone?.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
  const phoneLabel = brazilianPhone
    ? `(${brazilianPhone[1]}) ${brazilianPhone[2]}-${brazilianPhone[3]}`
    : phone && "+" + phone;

  return (
    <footer className="public-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Brand />
          <p className="footer-professional">
            <strong>{dentistProfile.name}</strong>
            <span>{dentistProfile.credentials}</span>
          </p>
        </div>
        <nav aria-labelledby="footer-treatments">
          <h2 id="footer-treatments">Tratamentos</h2>
          <ul>
            {treatments.map(({ slug, title }) => (
              <li key={slug}>
                <Link href={`/tratamentos/${slug}`}>{title}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <section aria-labelledby="footer-contact">
          <h2 id="footer-contact">Contato</h2>
          <ul className="footer-contact-list">
            {whatsapp && (
              <li>
                <a href={whatsapp} aria-label={`WhatsApp ${phoneLabel}`}>
                  <WhatsAppIcon size={18} /> {phoneLabel}
                </a>
              </li>
            )}
            <li>
              <a href={clinicMapUrl} target="_blank" rel="noreferrer">
                <MapPin size={18} aria-hidden="true" />
                <span>
                  {clinicAddress.street}
                  <br />
                  {clinicAddress.room}
                  <br />
                  {clinicAddress.city}
                </span>
              </a>
            </li>
            <li>
              <a
                href={clinicInstagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram da Lumia"
              >
                <InstagramIcon size={18} /> @lumia_odonto
              </a>
            </li>
          </ul>
        </section>
        <nav className="footer-legal" aria-label="Políticas do site">
          <Link href="/privacidade">Política de Privacidade</Link>
          <Link href="/termos-de-uso">Termos de Uso</Link>
        </nav>
      </div>
    </footer>
  );
}
