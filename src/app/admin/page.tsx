import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, CalendarDays, CalendarPlus, Files } from "lucide-react";
import { AdminFrame } from "@/components/admin-frame";
import { currentAdmin } from "@/lib/auth";

export const metadata = { title: "Área administrativa" };

const actions = [
  {
    href: "/admin/agendamento",
    label: "Realizar agendamento",
    icon: CalendarPlus,
  },
  { href: "/admin/agenda", label: "Visualizar agenda", icon: CalendarDays },
  { href: "/admin/documentos", label: "Documentos", icon: Files },
];

export default async function AdminPage() {
  if (!(await currentAdmin())) redirect("/admin/login");

  return (
    <AdminFrame section="menu">
      <div className="admin-home-intro">
        <span className="admin-emblem">
          <Image src="/lumia.webp" alt="" width={52} height={52} />
        </span>
        <h1 className="admin-greeting">Olá!</h1>
      </div>
      <nav className="admin-menu" aria-label="Menu administrativo">
        {actions.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className="admin-menu-link">
            <span className="admin-symbol">
              <Icon size={26} aria-hidden="true" />
            </span>
            <strong>{label}</strong>
            <span className="admin-menu-arrow" aria-hidden="true">
              <ArrowRight size={17} />
            </span>
          </Link>
        ))}
      </nav>
    </AdminFrame>
  );
}
