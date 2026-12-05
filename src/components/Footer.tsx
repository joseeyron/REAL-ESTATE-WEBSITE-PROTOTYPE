import { LOCATION_GUIDES } from '../data/locations';
import { SITE_CONFIG } from '../data/siteConfig';
import { Link } from '../router/RouterContext';
import { trackEvent } from '../utils/analytics';

export function Footer() {
  return (
    <footer className="border-t hairline-border bg-[#070708] pb-24 md:pb-12">
      <div className="mx-auto max-w-[1280px] px-6 pt-16 pb-10 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Prototype Context */}
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="font-display text-2xl font-semibold tracking-tight text-[#F4F2ED]"
            >
              {SITE_CONFIG.businessName}
            </Link>
            <p className="mt-3 text-sm text-[#A3A098]">
              {SITE_CONFIG.professionalName} · {SITE_CONFIG.professionalPosition}
              <br />
              {SITE_CONFIG.primaryLocation}
            </p>
            <p className="mt-5 max-w-md text-xs leading-relaxed text-[#A3A098]/85">
              Demonstration prototype showcasing digital marketing, local SEO structure, and lead
              capture design for independent real estate professionals in the Philippines. All
              properties, contact endpoints, and sample testimonials shown are fictional
              demonstration content.
            </p>
          </div>

          {/* Site Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-wider text-[#D4AF6A] uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A3A098]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#F4F2ED]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/properties" className="transition-colors hover:text-[#F4F2ED]">
                  Properties
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#F4F2ED]">
                  About the Broker
                </Link>
              </li>
              <li>
                <Link to="/insights" className="transition-colors hover:text-[#F4F2ED]">
                  Real Estate Insights
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#F4F2ED]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-wider text-[#D4AF6A] uppercase">
              Locations
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A3A098]">
              {LOCATION_GUIDES.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    to={`/locations/${loc.slug}`}
                    className="transition-colors hover:text-[#F4F2ED]"
                  >
                    {loc.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/properties?location=metro-manila"
                  className="transition-colors hover:text-[#F4F2ED]"
                >
                  Metro Manila (Selected)
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-[#D4AF6A] uppercase">
              Direct Contact
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A3A098]">
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  onClick={() => trackEvent('phone_click', { channel: 'footer' })}
                  className="tabular-nums transition-colors hover:text-[#F4F2ED]"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.landlineHref}
                  onClick={() => trackEvent('phone_click', { channel: 'footer_landline' })}
                  className="tabular-nums transition-colors hover:text-[#F4F2ED]"
                >
                  {SITE_CONFIG.contact.landlineDisplay}
                </a>
              </li>
              <li className="break-all">
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="transition-colors hover:text-[#F4F2ED]"
                >
                  {SITE_CONFIG.contact.emailDisplay}
                </a>
              </li>
              <li className="text-xs leading-relaxed text-[#A3A098]/85">
                {SITE_CONFIG.contact.officeNote}
              </li>
              <li className="pt-1 flex flex-wrap gap-4">
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { channel: 'footer' })}
                  className="text-xs font-medium text-[#D4AF6A] transition-colors hover:text-[#E2C282]"
                >
                  WhatsApp
                </a>
                <span aria-hidden="true" className="text-[#A3A098]/40">
                  ·
                </span>
                <a
                  href={SITE_CONFIG.contact.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('messenger_click', { channel: 'footer' })}
                  className="text-xs font-medium text-[#D4AF6A] transition-colors hover:text-[#E2C282]"
                >
                  Messenger
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* SEO Readiness Note & Copyright */}
        <div className="mt-14 border-t hairline-border pt-6 flex flex-col gap-3 text-xs text-[#A3A098]/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.businessName}. Demonstration Website Prototype.
          </p>
          <p>
            SEO readiness configured; live search rankings require a production domain, indexing,
            and ongoing original content.
          </p>
        </div>
      </div>
    </footer>
  );
}
