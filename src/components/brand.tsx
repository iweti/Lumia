import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return (
    <Link
      href="/"
      className="brand"
      aria-label="Lumia Odontologia — página inicial"
    >
      <Image src="/lumia.webp" alt="" width={49} height={49} />
      <span>
        <strong>Lumia</strong>
        <small>Odontologia</small>
      </span>
    </Link>
  );
}
