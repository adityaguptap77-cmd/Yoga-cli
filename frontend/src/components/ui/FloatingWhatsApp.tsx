import Link from 'next/link';
import Icon from './Icon';
import { buildWhatsAppHref } from '@/lib/whatsapp';

export default function FloatingWhatsApp({ whatsapp, phone, founderName }: { whatsapp?: string; phone?: string; founderName?: string }) {
  const msg = `Namaste ${founderName ? founderName.split(' ')[0] : 'Neha'}, I would like to enquire about a yoga or sound healing session at Yovana Yog.`;
  const wa = buildWhatsAppHref(whatsapp, phone, msg);

  if (wa.external) {
    return (
      <a className="wa-float" href={wa.href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <Icon name="whatsapp" size={20} />
        <span>WhatsApp</span>
      </a>
    );
  }

  return (
    <Link className="wa-float" href={wa.href} aria-label="Quick enquiry or WhatsApp contact">
      <Icon name="whatsapp" size={20} />
      <span>Enquire / WhatsApp</span>
    </Link>
  );
}
