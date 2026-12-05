import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Link, useRouter } from '../router/RouterContext';
import { trackEvent } from '../utils/analytics';

const NAV_ITEMS = [
  { label: 'Properties', to: '/properties' },
  { label: 'Locations', to: '/locations' },
  { label: 'Insights', to: '/insights' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b hairline-border bg-[#0A0A0B]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-4 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-display text-xl font-semibold tracking-tight text-[#F4F2ED] transition-colors hover:text-[#D4AF6A] whitespace-nowrap shrink-0 sm:text-2xl"
        >
          {SITE_CONFIG.businessName}
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#D4AF6A]'
                    : 'text-[#A3A098] hover:text-[#F4F2ED]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#D4AF6A] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact?mode=viewing"
            onClick={() => trackEvent('property_inquiry_click', { channel: 'header_cta' })}
            className="hidden rounded-sm bg-[#D4AF6A] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#0A0A0B] transition-colors hover:bg-[#E2C282] whitespace-nowrap shrink-0 md:inline-flex"
          >
            Schedule Viewing
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border hairline-border text-[#F4F2ED] transition-colors hover:border-[#D4AF6A] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t hairline-border bg-[#0E0E11] px-6 py-6 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center justify-between border-b hairline-border py-3 text-base font-medium transition-colors ${
                    active ? 'text-[#D4AF6A]' : 'text-[#F4F2ED]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="text-xs text-[#D4AF6A]">Current</span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 flex flex-col gap-3">
            <Link
              to="/contact?mode=viewing"
              onClick={() => {
                setMobileOpen(false);
                trackEvent('property_inquiry_click', { channel: 'mobile_menu_cta' });
              }}
              className="flex min-h-[44px] items-center justify-center rounded-sm bg-[#D4AF6A] px-5 py-3 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C282]"
            >
              Schedule a Viewing
            </Link>
            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { channel: 'mobile_menu' })}
              className="flex min-h-[44px] items-center justify-center rounded-sm border hairline-border px-5 py-3 text-sm font-medium text-[#F4F2ED] transition-colors hover:border-[#D4AF6A]"
            >
              Message via WhatsApp (Demo)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
