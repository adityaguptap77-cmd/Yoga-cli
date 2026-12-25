/** Build a WhatsApp chat URL when a studio WhatsApp or mobile number is configured, or fall back to the enquiry section. */
export function buildWhatsAppHref(whatsapp?: string, phone?: string, message = 'Namaste Neha, I would like to enquire about a session at Yovana Yog.'): { href: string; external: boolean } {
  let digits = (whatsapp || phone || '').replace(/\D/g, '');
  if (digits.length === 14 && digits.startsWith('0091')) digits = digits.slice(2);
  else if (digits.length === 13 && digits.startsWith('910')) digits = `91${digits.slice(3)}`;
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  if (digits.length === 10 && /^[6-9]/.test(digits)) digits = `91${digits}`;
  if (digits.length >= 10 && digits.length <= 15) {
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
