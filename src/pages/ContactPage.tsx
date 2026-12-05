import { Globe, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { useEffect } from 'react';
import { InquiryFormMode, InquiryTabsForm } from '../components/InquiryTabsForm';
import { BROKER_BUSINESS_CARD_URL, SITE_CONFIG } from '../data/siteConfig';
import { useRouter } from '../router/RouterContext';
import { trackEvent } from '../utils/analytics';
import { applyRouteSeo, buildBreadcrumbSchema } from '../utils/seo';

export function ContactPage() {
  const { searchParams } = useRouter();
  const modeParam: InquiryFormMode =
    searchParams.get('mode') === 'viewing' ? 'viewing' : 'inquiry';
  const propertyParam = searchParams.get('property') ?? '';

  useEffect(() => {
    applyRouteSeo({
      title: `Contact & Schedule a Viewing | ${SITE_CONFIG.businessName}`,
      description:
        'Send a property inquiry or schedule a viewing in Lipa City, Batangas, Laguna, Cavite, or Metro Manila with Jasper Robles at Fortis Realty.',
      path: '/contact',
      jsonLd: [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]),
      ],
    });
  }, []);

  return (
    <main className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-20">
      <div className="border-b hairline-border pb-10">
        <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
          Direct Inquiry &amp; Viewing Coordination
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#F4F2ED] sm:text-5xl">
          Contact {SITE_CONFIG.businessName}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A3A098]">
          Use the inline form below to ask about sample listings, schedule a guided property tour
          with {SITE_CONFIG.professionalName}, or connect directly via phone, email, or messaging.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left: Business Card & Direct Contact Details */}
        <div className="space-y-8 lg:col-span-5">
          {/* Official Business Card */}
          <section className="border hairline-border bg-[#131316] p-5">
            <div className="mb-3 flex items-center justify-between text-xs">
              <span className="font-semibold tracking-wider text-[#D4AF6A] uppercase">
                Broker Business Card
              </span>
              <span className="text-[#A3A098] tabular-nums">REB {SITE_CONFIG.rebLicense}</span>
            </div>
            <div className="overflow-hidden border hairline-border bg-[#0A0A0B]">
              <img
                src={BROKER_BUSINESS_CARD_URL}
                alt={`Business card of ${SITE_CONFIG.fullCardName} — ${SITE_CONFIG.businessName}`}
                referrerPolicy="no-referrer"
                className="block h-auto w-full object-contain"
              />
            </div>
          </section>

          <section className="border hairline-border bg-[#131316] p-7">
            <h2 className="font-display text-2xl font-semibold text-[#F4F2ED]">
              Broker Contact Details
            </h2>
            <p className="mt-1 text-xs text-[#D4AF6A]">
              {SITE_CONFIG.fullCardName} · {SITE_CONFIG.professionalPosition}
            </p>

            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="text-xs text-[#A3A098]">Mobile &amp; Landline</dt>
                <dd className="mt-1.5 flex flex-col gap-1.5">
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    onClick={() => trackEvent('phone_click', { channel: 'contact_page_mobile' })}
                    className="inline-flex items-center gap-2 font-medium text-[#F4F2ED] tabular-nums hover:text-[#D4AF6A]"
                  >
                    <Phone className="h-4 w-4 text-[#D4AF6A]" />
                    <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.contact.landlineHref}
                    onClick={() => trackEvent('phone_click', { channel: 'contact_page_landline' })}
                    className="inline-flex items-center gap-2 font-medium text-[#F4F2ED] tabular-nums hover:text-[#D4AF6A]"
                  >
                    <Phone className="h-4 w-4 text-[#A3A098]" />
                    <span>{SITE_CONFIG.contact.landlineDisplay}</span>
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs text-[#A3A098]">Email Address</dt>
                <dd className="mt-1">
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="inline-flex items-center gap-2 font-medium text-[#F4F2ED] break-all hover:text-[#D4AF6A]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#D4AF6A]" />
                    <span>{SITE_CONFIG.contact.emailDisplay}</span>
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs text-[#A3A098]">Website</dt>
                <dd className="mt-1">
                  <a
                    href={SITE_CONFIG.contact.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-[#F4F2ED] hover:text-[#D4AF6A]"
                  >
                    <Globe className="h-4 w-4 shrink-0 text-[#D4AF6A]" />
                    <span>{SITE_CONFIG.contact.websiteDisplay}</span>
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs text-[#A3A098]">Office Address</dt>
                <dd className="mt-1 inline-flex items-start gap-2 text-[#F4F2ED]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" />
                  <span>{SITE_CONFIG.contact.officeNote}</span>
                </dd>
              </div>
            </dl>

            <div className="mt-6 grid grid-cols-1 gap-3 border-t hairline-border pt-6 sm:grid-cols-2">
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { channel: 'contact_page' })}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-sm border hairline-border px-4 py-2.5 text-xs font-semibold text-[#F4F2ED] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={SITE_CONFIG.contact.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('messenger_click', { channel: 'contact_page' })}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-sm border hairline-border px-4 py-2.5 text-xs font-semibold text-[#F4F2ED] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
              >
                <Send className="h-4 w-4 text-[#D4AF6A]" />
                <span>Messenger</span>
              </a>
            </div>
          </section>

          <section className="border hairline-border bg-[#131316] p-7">
            <h2 className="font-display text-2xl font-semibold text-[#F4F2ED]">
              Service Locations
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[#A3A098]">
              {SITE_CONFIG.serviceAreas.map((area) => (
                <li key={area} className="border-b hairline-border pb-2 last:border-b-0 last:pb-0">
                  {area}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Right: Inline Tabbed Inquiry & Viewing Form */}
        <div className="lg:col-span-7">
          <InquiryTabsForm defaultPropertySlug={propertyParam} initialMode={modeParam} />
        </div>
      </div>
    </main>
  );
}
