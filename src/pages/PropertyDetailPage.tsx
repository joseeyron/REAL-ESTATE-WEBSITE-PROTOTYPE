import { ArrowLeft, ChevronLeft, ChevronRight, Expand, MapPin, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { ArchitecturalVisual } from '../components/ArchitecturalVisual';
import { InquiryFormMode, InquiryTabsForm } from '../components/InquiryTabsForm';
import { PropertyCard } from '../components/PropertyCard';
import { formatPhp, SAMPLE_PROPERTIES } from '../data/properties';
import { BROKER_PORTRAIT_URL, SITE_CONFIG } from '../data/siteConfig';
import { Link } from '../router/RouterContext';
import { trackEvent } from '../utils/analytics';
import { applyRouteSeo, buildBreadcrumbSchema } from '../utils/seo';

export function PropertyDetailPage({ slug }: { slug: string }) {
  const property = SAMPLE_PROPERTIES.find((p) => p.slug === slug);

  const [activeFrameIdx, setActiveFrameIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [tabTrigger, setTabTrigger] = useState<{ mode: InquiryFormMode; nonce: number } | null>(
    null,
  );

  useEffect(() => {
    setActiveFrameIdx(0);
    setLightboxOpen(false);
  }, [slug]);

  useEffect(() => {
    if (!property) return;

    trackEvent('property_view', {
      property_slug: property.slug,
      property_name: property.name,
      location: property.locationLabel,
    });

    const origin = window.location.origin;
    applyRouteSeo({
      title: `${property.name} in ${property.locationLabel} | ${SITE_CONFIG.businessName}`,
      description: `${property.name} (${property.type}, ${formatPhp(property.price)}) in ${property.locationLabel}. ${property.summary}`,
      path: `/properties/${property.slug}`,
      jsonLd: [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Properties', path: '/properties' },
          { name: property.name, path: `/properties/${property.slug}` },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: property.name,
          description: property.summary,
          category: property.type,
          url: `${origin}/properties/${property.slug}`,
          offers: {
            '@type': 'Offer',
            price: property.price,
            priceCurrency: 'PHP',
            availability:
              property.status === 'Reserved'
                ? 'https://schema.org/LimitedAvailability'
                : 'https://schema.org/InStock',
          },
        },
      ],
    });
  }, [property]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!lightboxOpen || !property) return;
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setActiveFrameIdx((prev) => (prev + 1) % property.gallery.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveFrameIdx(
          (prev) => (prev - 1 + property.gallery.length) % property.gallery.length,
        );
      }
    },
    [lightboxOpen, property],
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  if (!property) {
    return (
      <main className="mx-auto max-w-[1280px] px-6 py-24 text-center lg:px-10">
        <h1 className="font-display text-4xl font-semibold text-[#F4F2ED]">
          Property Listing Not Found
        </h1>
        <p className="mt-3 text-base text-[#A3A098]">
          The requested sample property could not be found in the current demonstration catalog.
        </p>
        <Link
          to="/properties"
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#D4AF6A] px-6 py-2.5 text-sm font-semibold text-[#0A0A0B]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Properties Catalog</span>
        </Link>
      </main>
    );
  }

  const activeFrame = property.gallery[activeFrameIdx] ?? property.gallery[0];
  const relatedProperties = SAMPLE_PROPERTIES.filter((p) => p.slug !== property.slug)
    .sort((a, b) => {
      const aMatch = a.locationSlug === property.locationSlug || a.type === property.type ? 1 : 0;
      const bMatch = b.locationSlug === property.locationSlug || b.type === property.type ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, 3);

  const triggerInquirySection = (mode: InquiryFormMode) => {
    trackEvent('property_inquiry_click', {
      property_slug: property.slug,
      property_name: property.name,
      mode,
    });
    setTabTrigger({ mode, nonce: Date.now() });
    const el = document.getElementById('inquiry-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#A3A098]">
        <Link to="/" className="hover:text-[#F4F2ED]">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/properties" className="hover:text-[#F4F2ED]">
          Properties
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#D4AF6A]">{property.name}</span>
      </nav>

      {/* Top Property Summary Header */}
      <div className="mt-6 flex flex-col gap-6 border-b hairline-border pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A3A098]">
            <span>{property.type}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#D4AF6A]">{property.status}</span>
            <span aria-hidden="true">·</span>
            <span>Sample Demonstration Listing</span>
          </div>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#F4F2ED] sm:text-5xl">
            {property.name}
          </h1>
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-[#A3A098]">
            <MapPin className="h-4 w-4 text-[#D4AF6A]" />
            <span>{property.locationLabel}</span>
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 lg:items-end">
          <div>
            <p className="text-xs text-[#A3A098]">Sample Guide Price</p>
            <p className="mt-0.5 text-3xl font-semibold text-[#F4F2ED] tabular-nums">
              {formatPhp(property.price)}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => triggerInquirySection('inquiry')}
              className="inline-flex min-h-[44px] items-center rounded-sm bg-[#D4AF6A] px-5 py-2.5 text-xs font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C282] whitespace-nowrap"
            >
              Inquire About This Property
            </button>
            <button
              type="button"
              onClick={() => triggerInquirySection('viewing')}
              className="inline-flex min-h-[44px] items-center rounded-sm border hairline-border px-5 py-2.5 text-xs font-medium text-[#F4F2ED] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A] whitespace-nowrap"
            >
              Schedule a Viewing
            </button>
          </div>
        </div>
      </div>

      {/* Main Content + Sticky Inquiry Sidebar */}
      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left 7 cols: Gallery & Property Details */}
        <div className="space-y-12 lg:col-span-7">
          {/* Interactive Gallery */}
          <section aria-label="Property image gallery">
            <div className="relative overflow-hidden border hairline-border bg-[#131316]">
              <ArchitecturalVisual
                imageSrc={activeFrame.imageSrc}
                alt={`${property.name} — ${activeFrame.label}`}
                blueprintMode={activeFrame.blueprintMode ?? property.primaryBlueprint}
                title={property.name}
                subtitle={activeFrame.label}
                priority
                className="aspect-[16/10] w-full"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open fullscreen gallery"
                className="absolute right-4 bottom-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border hairline-border bg-[#0A0A0B]/85 px-3.5 py-2 text-xs font-medium text-[#F4F2ED] backdrop-blur-sm transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
              >
                <Expand className="h-3.5 w-3.5" />
                <span>Expand View</span>
              </button>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-[#A3A098]">
              <span>{activeFrame.caption}</span>
              <span className="tabular-nums shrink-0 ml-4">
                {activeFrameIdx + 1} / {property.gallery.length}
              </span>
            </div>

            {/* Thumbnail Switcher */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              {property.gallery.map((frame, index) => {
                const isSelected = index === activeFrameIdx;
                return (
                  <button
                    key={frame.id}
                    type="button"
                    onClick={() => setActiveFrameIdx(index)}
                    className={`group overflow-hidden border text-left transition-colors ${
                      isSelected
                        ? 'border-[#D4AF6A]'
                        : 'hairline-border opacity-75 hover:opacity-100'
                    }`}
                  >
                    <ArchitecturalVisual
                      imageSrc={frame.imageSrc}
                      alt={frame.label}
                      blueprintMode={frame.blueprintMode ?? property.primaryBlueprint}
                      subtitle={frame.label}
                      className="aspect-[4/3] w-full"
                    />
                    <div className="bg-[#131316] px-3 py-2 text-xs font-medium text-[#F4F2ED] truncate">
                      {frame.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Property Overview & Description */}
          <section>
            <h2 className="font-display text-3xl font-semibold text-[#F4F2ED]">
              Property Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#F4F2ED]/90">{property.summary}</p>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#A3A098]">
              {property.description.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </section>

          {/* Specifications */}
          <section>
            <h2 className="font-display text-3xl font-semibold text-[#F4F2ED]">
              Specifications
            </h2>
            <dl className="mt-5 grid grid-cols-1 gap-px border hairline-border bg-[#F4F2ED]/10 sm:grid-cols-2">
              {property.specifications.map((spec) => (
                <div key={spec.label} className="bg-[#131316] px-5 py-4">
                  <dt className="text-xs text-[#A3A098]">{spec.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-[#F4F2ED] tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Amenities */}
          <section>
            <h2 className="font-display text-3xl font-semibold text-[#F4F2ED]">
              Features &amp; Amenities
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {property.amenities.map((amenity) => (
                <li
                  key={amenity}
                  className="border hairline-border bg-[#131316] px-4 py-3 text-sm text-[#F4F2ED]/90"
                >
                  {amenity}
                </li>
              ))}
            </ul>
          </section>

          {/* Nearby Establishments & Vicinity Context */}
          <section>
            <h2 className="font-display text-3xl font-semibold text-[#F4F2ED]">
              Location &amp; Nearby Establishments
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A3A098]">
              {property.vicinityHighlights}
            </p>

            {/* Vicinity Context Table */}
            <div className="mt-5 border hairline-border bg-[#131316] divide-y divide-[#F4F2ED]/10">
              {property.nearbyEstablishments.map((place) => (
                <div
                  key={place.name}
                  className="flex flex-col justify-between gap-1 px-5 py-3.5 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-medium text-[#F4F2ED]">{place.name}</p>
                    <p className="text-xs text-[#A3A098]">{place.category}</p>
                  </div>
                  <span className="text-xs font-medium text-[#D4AF6A] tabular-nums">
                    {place.distance}
                  </span>
                </div>
              ))}
            </div>

            {/* Stylized Neighborhood Map Schematic */}
            <div className="mt-5 border hairline-border bg-[#0E0E11] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b hairline-border">
                <span className="text-xs font-medium text-[#F4F2ED]">
                  Vicinity Orientation Schematic · {property.locationLabel}
                </span>
                <Link
                  to={`/locations/${property.provinceGroup}`}
                  className="text-xs font-medium text-[#D4AF6A] hover:text-[#E2C282]"
                >
                  Explore {property.locationLabel} Market Guide
                </Link>
              </div>
              <svg
                viewBox="0 0 720 240"
                className="mt-4 h-44 w-full"
                role="img"
                aria-label={`Neighborhood context diagram for ${property.name}`}
              >
                <rect width="720" height="240" fill="#0B0B0D" />
                <path
                  d="M 40 185 Q 240 140 680 165"
                  fill="none"
                  stroke="rgba(244,242,237,0.22)"
                  strokeWidth="3"
                />
                <path
                  d="M 180 25 L 260 220"
                  fill="none"
                  stroke="rgba(244,242,237,0.14)"
                  strokeWidth="2"
                />
                <circle cx="360" cy="120" r="54" fill="none" stroke="rgba(212,175,106,0.22)" strokeDasharray="4 4" />
                <circle cx="360" cy="120" r="96" fill="none" stroke="rgba(212,175,106,0.12)" strokeDasharray="4 4" />
                <circle cx="360" cy="120" r="8" fill="#D4AF6A" />
                <text
                  x="360"
                  y="98"
                  textAnchor="middle"
                  fill="#F4F2ED"
                  fontSize="12"
                  fontFamily="sans-serif"
                  fontWeight="600"
                >
                  {property.name}
                </text>
                {property.nearbyEstablishments.slice(0, 3).map((item, idx) => {
                  const coords = [
                    { x: 135, y: 78 },
                    { x: 565, y: 80 },
                    { x: 535, y: 196 },
                  ][idx];
                  return (
                    <g key={item.name}>
                      <line
                        x1="360"
                        y1="120"
                        x2={coords.x}
                        y2={coords.y}
                        stroke="rgba(212,175,106,0.3)"
                        strokeDasharray="3 3"
                      />
                      <circle cx={coords.x} cy={coords.y} r="4" fill="#A3A098" />
                      <text
                        x={coords.x}
                        y={coords.y - 10}
                        textAnchor="middle"
                        fill="#A3A098"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        {item.name} ({item.distance})
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </section>
        </div>

        {/* Right 5 cols: Broker Card + Inline Tabbed Inquiry & Viewing Form */}
        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-24 space-y-6">
            {/* Broker Header Card */}
            <div className="flex items-center gap-4 border hairline-border bg-[#131316] p-5">
              <div className="h-16 w-16 shrink-0 overflow-hidden border hairline-border">
                <ArchitecturalVisual
                  imageSrc={BROKER_PORTRAIT_URL}
                  alt={SITE_CONFIG.professionalName}
                  blueprintMode="residence-plan"
                  imgClassName="object-top"
                  className="h-full w-full"
                />
              </div>
              <div>
                <p className="text-xs text-[#D4AF6A]">
                  {SITE_CONFIG.professionalPosition} · REB {SITE_CONFIG.rebLicense}
                </p>
                <h2 className="font-display text-xl font-semibold text-[#F4F2ED]">
                  {SITE_CONFIG.fullCardName}
                </h2>
                <p className="mt-0.5 text-xs text-[#A3A098] tabular-nums">
                  {SITE_CONFIG.businessName} · {SITE_CONFIG.contact.phoneDisplay}
                </p>
              </div>
            </div>

            {/* Inline Tabbed Inquiry & Schedule Viewing Form */}
            <InquiryTabsForm
              defaultPropertySlug={property.slug}
              compact
              externalModeTrigger={tabTrigger}
            />
          </div>
        </aside>
      </div>

      {/* Related Properties */}
      <section className="mt-20 border-t hairline-border pt-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
              Continue Exploring
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F4F2ED]">
              Related Sample Properties
            </h2>
          </div>
          <Link to="/properties" className="text-sm font-medium text-[#D4AF6A] hover:text-[#E2C282]">
            All Properties
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {relatedProperties.map((rel) => (
            <PropertyCard key={rel.slug} property={rel} />
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${property.name} gallery lightbox`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050506]/96 p-4 sm:p-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-[#F4F2ED]">{property.name}</p>
              <p className="text-xs text-[#A3A098]">
                {activeFrame.label} · {activeFrameIdx + 1} of {property.gallery.length}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close gallery"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border hairline-border text-[#F4F2ED] hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative mx-auto flex w-full max-w-5xl flex-1 items-center justify-center py-6">
            <button
              type="button"
              onClick={() =>
                setActiveFrameIdx(
                  (prev) => (prev - 1 + property.gallery.length) % property.gallery.length,
                )
              }
              aria-label="Previous gallery item"
              className="mr-3 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border hairline-border bg-[#131316] text-[#F4F2ED] hover:border-[#D4AF6A]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="w-full overflow-hidden border hairline-border bg-[#131316]">
              <ArchitecturalVisual
                imageSrc={activeFrame.imageSrc}
                alt={activeFrame.label}
                blueprintMode={activeFrame.blueprintMode ?? property.primaryBlueprint}
                title={property.name}
                subtitle={activeFrame.label}
                className="aspect-[16/10] w-full max-h-[70vh]"
              />
            </div>

            <button
              type="button"
              onClick={() => setActiveFrameIdx((prev) => (prev + 1) % property.gallery.length)}
              aria-label="Next gallery item"
              className="ml-3 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border hairline-border bg-[#131316] text-[#F4F2ED] hover:border-[#D4AF6A]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <p className="text-center text-xs text-[#A3A098]">{activeFrame.caption}</p>
        </div>
      )}
    </main>
  );
}
