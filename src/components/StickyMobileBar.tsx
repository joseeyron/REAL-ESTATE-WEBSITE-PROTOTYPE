import { MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useRouter } from '../router/RouterContext';
import { trackEvent } from '../utils/analytics';

export function StickyMobileBar() {
  const { pathname, navigate } = useRouter();

  const handleInquire = () => {
    trackEvent('property_inquiry_click', { channel: 'sticky_mobile_bar' });
    const inlineForm = document.getElementById('inquiry-section');
    if (inlineForm && pathname.startsWith('/properties/')) {
      inlineForm.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate('/contact');
  };

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-30 border-t hairline-border bg-[#0E0E11]/95 backdrop-blur-md md:hidden"
    >
      <div className="grid h-14 grid-cols-3 divide-x divide-[#F4F2ED]/10">
        <a
          href={SITE_CONFIG.contact.phoneHref}
          onClick={() => trackEvent('phone_click', { channel: 'sticky_mobile_bar' })}
          className="flex items-center justify-center gap-2 text-xs font-medium text-[#F4F2ED] transition-colors active:bg-[#1A1A1F] whitespace-nowrap"
        >
          <Phone className="h-3.5 w-3.5 text-[#D4AF6A]" />
          <span>Call</span>
        </a>
        <a
          href={SITE_CONFIG.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { channel: 'sticky_mobile_bar' })}
          className="flex items-center justify-center gap-2 text-xs font-medium text-[#F4F2ED] transition-colors active:bg-[#1A1A1F] whitespace-nowrap"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[#D4AF6A]" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={handleInquire}
          className="flex items-center justify-center bg-[#D4AF6A] text-xs font-semibold text-[#0A0A0B] transition-colors active:bg-[#E2C282] whitespace-nowrap"
        >
          Inquire Now
        </button>
      </div>
    </div>
  );
}
