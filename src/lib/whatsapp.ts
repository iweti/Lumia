export function getClinicWhatsappUrl() {
  const phone = process.env.CLINIC_WHATSAPP?.trim() || "5511957555142";

  return /^[1-9]\d{9,14}$/.test(phone) ? "https://wa.me/" + phone : null;
}
