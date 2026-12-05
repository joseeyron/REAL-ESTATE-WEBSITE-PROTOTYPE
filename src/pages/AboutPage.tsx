import { ArrowRight, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useEffect } from 'react';
import { ArchitecturalVisual } from '../components/ArchitecturalVisual';
import {
  BROKER_BUSINESS_CARD_URL,
  BROKER_PORTRAIT_URL,
  SITE_CONFIG,
} from '../data/siteConfig';
import { Link } from '../router/RouterContext';
import { trackEvent } from '../utils/analytics';
import { applyRouteSeo, buildBreadcrumbSchema } from '../utils/seo';

export function AboutPage() {
  useEffect(() => {
    applyRouteSeo({
      title: `About ${SITE_CONFIG.professionalName} | ${SITE_CONFIG.businessName}`,
      description:
        'Meet Jasper M. Robles, CEO - President and Licensed Real Estate Broker at Fortis Realty serving Lipa City, Batangas, Laguna, Cavite, and Metro Manila.',
      path: '/about',
      jsonLd: [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About the Broker', path: '/about' },
        ]),
      ],
    });
  }, []);

  return (
    <main className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-20">
      {/* Intro Split */}
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <div className="overflow-hidden border hairline-border bg-[#131316]">
            <ArchitecturalVisual
              imageSrc={BROKER_PORTRAIT_URL}
              alt={`${SITE_CONFIG.fullCardName} — ${SITE_CONFIG.professionalPosition}`}
              blueprintMode="residence-plan"
              imgClassName="object-top"
              priority
              className="aspect-square w-full"
            />
          </div>

          {/* Official Business Card Preview */}
          <div className="border hairline-border bg-[#131316] p-4">
            <div className="mb-3 flex items-center justify-between text-xs text-[#A3A098]">
              <span className="font-medium text-[#D4AF6A]">Official Business Card</span>
              <span className="tabular-nums">REB License {SITE_CONFIG.rebLicense}</span>
            </div>
            <div className="overflow-hidden border hairline-border bg-[#0A0A0B]">
              <img
                src={BROKER_BUSINESS_CARD_URL}
                alt={`Official business card of ${SITE_CONFIG.fullCardName}, ${SITE_CONFIG.businessName}`}
                referrerPolicy="no-referrer"
                className="block h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
            {SITE_CONFIG.professionalPosition}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-[#F4F2ED] sm:text-5xl">
            {SITE_CONFIG.fullCardName}
          </h1>
          <p className="mt-2 text-xs font-mono tracking-wide text-[#D4AF6A]">
            {SITE_CONFIG.designations} · REB LICENSE: {SITE_CONFIG.rebLicense}
          </p>
          <p className="mt-2 text-sm font-medium text-[#F4F2ED]/85">
            {SITE_CONFIG.secondaryRole} · {SITE_CONFIG.businessName}
          </p>

          <p className="mt-6 text-base leading-relaxed text-[#F4F2ED]/90">
            Based at {SITE_CONFIG.contact.officeNote}, {SITE_CONFIG.professionalName} leads{' '}
            {SITE_CONFIG.businessName} with advisory grounded in local market clarity, disciplined
            property vetting, and responsive client service.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#A3A098]">
            For families, professionals, and investors evaluating real estate across Batangas,
            Laguna, Cavite, and selected areas of Metro Manila, fragmented social media posts rarely
            tell the whole story. Fortis Realty organizes curated residential opportunities, local
            neighborhood guides, and direct viewing scheduling in one dependable platform.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 border-y hairline-border py-6 sm:grid-cols-2">
            <div>
              <h2 className="text-xs font-semibold tracking-wider text-[#D4AF6A] uppercase">
                Areas of Specialization
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#F4F2ED]/90">
                <li>Mid-rise &amp; Urban Condominiums</li>
                <li>Gated House &amp; Lot Family Residences</li>
                <li>Master-Planned Townhomes</li>
                <li>Titled Residential Lots &amp; Legacy Assets</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-wider text-[#D4AF6A] uppercase">
                Service Areas
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#F4F2ED]/90">
                <li>Lipa City &amp; Batangas Province</li>
                <li>Santa Rosa, Nuvali &amp; Calamba, Laguna</li>
                <li>Tagaytay &amp; Daang Hari Corridors, Cavite</li>
                <li>Selected Areas of Metro Manila</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/properties"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#D4AF6A] px-6 py-2.5 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C282]"
            >
              <span>Explore Available Properties</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center rounded-sm border hairline-border px-6 py-2.5 text-sm font-medium text-[#F4F2ED] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
            >
              Contact {SITE_CONFIG.professionalName}
            </Link>
          </div>
        </div>
      </div>

      {/* Approach to Assisting Buyers */}
      <section className="mt-20 border-t hairline-border pt-16">
        <h2 className="font-display text-3xl font-semibold text-[#F4F2ED]">
          Approach to Assisting Buyers
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="border hairline-border bg-[#131316] p-7">
            <span className="font-mono text-xs text-[#D4AF6A]">01.</span>
            <h3 className="mt-3 font-display text-2xl font-semibold text-[#F4F2ED]">
              Needs &amp; Budget Alignment
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A3A098]">
              Every search begins by clarifying household space needs, commute routes, and comfort
              with total acquisition costs—before scheduling unnecessary drives.
            </p>
          </div>
          <div className="border hairline-border bg-[#131316] p-7">
            <span className="font-mono text-xs text-[#D4AF6A]">02.</span>
            <h3 className="mt-3 font-display text-2xl font-semibold text-[#F4F2ED]">
              Organized Site Tours
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A3A098]">
              Viewings are grouped geographically with clear comparison sheets covering lot cuts,
              floor efficiency, nearby hospitals, schools, and expressway exits.
            </p>
          </div>
          <div className="border hairline-border bg-[#131316] p-7">
            <span className="font-mono text-xs text-[#D4AF6A]">03.</span>
            <h3 className="mt-3 font-display text-2xl font-semibold text-[#F4F2ED]">
              Transparent Step Guidance
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A3A098]">
              Buyers receive clear explanations of reservation procedures, standard closing costs,
              and financing checklists without pressure tactics.
            </p>
          </div>
        </div>
      </section>

      {/* Direct Contact & Card Details */}
      <section className="mt-16 border hairline-border bg-[#131316] p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[#F4F2ED]">
              Direct Contact Channels
            </h2>
            <p className="mt-2 text-sm text-[#A3A098]">
              Reach {SITE_CONFIG.fullCardName} at {SITE_CONFIG.businessName} via phone, email, or
              Lipa City office appointment.
            </p>
            <div className="mt-6 space-y-3 text-sm text-[#F4F2ED]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" />
                <span>{SITE_CONFIG.contact.officeNote}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF6A]" />
                <span className="flex flex-wrap gap-3 tabular-nums">
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    onClick={() => trackEvent('phone_click', { channel: 'about_page' })}
                    className="hover:text-[#D4AF6A]"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                  <span aria-hidden="true" className="text-[#A3A098]/40">
                    ·
                  </span>
                  <a
                    href={SITE_CONFIG.contact.landlineHref}
                    onClick={() => trackEvent('phone_click', { channel: 'about_page_landline' })}
                    className="hover:text-[#D4AF6A]"
                  >
                    {SITE_CONFIG.contact.landlineDisplay}
                  </a>
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF6A]" />
                <a href={SITE_CONFIG.contact.emailHref} className="hover:text-[#D4AF6A]">
                  {SITE_CONFIG.contact.emailDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-[#D4AF6A]" />
                <a
                  href={SITE_CONFIG.contact.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF6A]"
                >
                  {SITE_CONFIG.contact.websiteDisplay}
                </a>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:items-end">
            <div className="flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { channel: 'about_page' })}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border hairline-border px-4 py-2 text-xs font-medium text-[#F4F2ED] hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={SITE_CONFIG.contact.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('messenger_click', { channel: 'about_page' })}
                className="inline-flex min-h-[42px] items-center rounded-sm border hairline-border px-4 py-2 text-xs font-medium text-[#F4F2ED] hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
              >
                Facebook Messenger
              </a>
            </div>
            <div className="flex flex-wrap gap-4 text-xs text-[#A3A098]">
              {SITE_CONFIG.contact.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF6A]"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
