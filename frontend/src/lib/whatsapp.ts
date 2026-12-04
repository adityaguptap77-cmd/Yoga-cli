/** Build a WhatsApp chat URL when a studio WhatsApp or mobile number is configured, or fall back to the enquiry section. */
export function buildWhatsAppHref(whatsapp?: string, phone?: string, message = 'Namaste Neha, I would like to enquire about a session at Yovana Yog.'): { href: string; external: boolean } {
  const raw = (whatsapp || phone || '').replace(/[^\d]/g, '');
  let digits = raw;
  if (digits.length === 10 && /^[6-9]/.test(digits)) digits = `91${digits}`;
  if (digits.length >= 10) {
    return {
      href: `https://wa.me/${digits}?text=${encodeURIComponent(message)}`,
      external: true,
    };
  }
  return {
    href: `/contact?via=whatsapp`,
    external: false,
  };
}
