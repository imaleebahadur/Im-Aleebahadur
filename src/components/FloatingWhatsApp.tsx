import { MessageCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteData';

/**
 * Compact floating WhatsApp button.
 * Sized cleanly (48px) so sticky elements stay well below the 15% mobile height cap.
 */
export function FloatingWhatsApp() {
  const prefilledText = encodeURIComponent(
    `Hi ${BRAND_CONFIG.founderName}, I'd like to book a free e-commerce consultation for my online store.`
  );
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumberRaw}?text=${prefilledText}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Ali Bahadur"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 h-12 px-4 rounded-full bg-[#0F172A] text-white border border-slate-700 shadow-lg hover:bg-[#1E40AF] hover:border-[#1E40AF] transition-colors duration-150"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
        WhatsApp Consultation
      </span>
    </a>
  );
}
