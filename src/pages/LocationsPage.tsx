import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { useEffect } from 'react';
import { ArchitecturalVisual } from '../components/ArchitecturalVisual';
import { PropertyCard } from '../components/PropertyCard';
import { LOCATION_GUIDES } from '../data/locations';
import { SAMPLE_PROPERTIES } from '../data/properties';
import { SITE_CONFIG } from '../data/siteConfig';
import { Link } from '../router/RouterContext';
import { applyRouteSeo, buildBreadcrumbSchema } from '../utils/seo';

export function LocationsPage({ slug }: { slug?: string }) {
  const activeGuide = slug ? LOCATION_GUIDES.find((l) => l.slug === slug) : undefined;

  useEffect(() => {
    if (slug && activeGuide) {
      applyRouteSeo({
        title: activeGuide.seoTitle,
        description: activeGuide.seoDescription,
        path: `/locations/${activeGuide.slug}`,
        jsonLd: [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Locations', path: '/locations' },
            { name: activeGuide.name, path: `/locations/${activeGuide.slug}` },
          ]),
        ],
      });
    } else if (!slug) {
      applyRouteSeo({
        title: `Service Locations — Batangas, Laguna & Cavite | ${SITE_CONFIG.businessName}`,
        description:
          'Explore local real estate market pages for Lipa City, Batangas, Laguna, and Cavite. Browse sample listings and schedule a property consultation.',
        path: '/locations',
        jsonLd: [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Locations', path: '/locations' },
          ]),
        ],
      });
    }
  }, [slug, activeGuide]);

  // Unknown location slug fallback
  if (slug && !activeGuide) {
    return (
      <main className="mx-auto max-w-[1280px] px-6 py-24 text-center lg:px-10">
        <h1 className="font-display text-4xl font-semibold text-[#F4F2ED]">
          Location Guide Not Found
        </h1>
        <p className="mt-3 text-base text-[#A3A098]">
          Select one of our primary Southern Luzon location guides below.
        </p>
        <Link
          to="/locations"
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#D4AF6A] px-6 py-2.5 text-sm font-semibold text-[#0A0A0B]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>View All Service Locations</span>
        </Link>
      </main>
    );
  }

  // Overview /locations page
  if (!activeGuide) {
    return (
      <main className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-20">
        <div className="border-b hairline-border pb-10">
          <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
            Regional Search &amp; Market Guides
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#F4F2ED] sm:text-5xl">
            Locations Served
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A3A098]">
            Each dedicated location page is structured around authentic local buyer considerations,
            expressway connectivity, nearby institutions, and matching sample property listings.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {LOCATION_GUIDES.map((guide) => {
            const matchingCount = SAMPLE_PROPERTIES.filter(
              (p) => p.locationSlug === guide.slug || p.provinceGroup === guide.slug,
            ).length;
            return (
              <article
                key={guide.slug}
                className="group flex flex-col border hairline-border bg-[#131316] transition-colors hover:border-[#D4AF6A]/45"
              >
                <Link to={`/locations/${guide.slug}`} className="block overflow-hidden">
                  <ArchitecturalVisual
                    imageSrc={guide.heroImage}
                    alt={`${guide.name} residential real estate`}
                    blueprintMode={guide.heroBlueprint}
                    title={guide.name}
                    className="aspect-[16/9] w-full"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs text-[#D4AF6A]">{guide.regionLabel}</p>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-[#F4F2ED] transition-colors group-hover:text-[#D4AF6A]">
                    <Link to={`/locations/${guide.slug}`}>{guide.headline}</Link>
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#A3A098]">
                    {guide.intro}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t hairline-border pt-4 text-xs">
                    <span className="text-[#A3A098] tabular-nums">
                      {matchingCount} Sample {matchingCount === 1 ? 'Property' : 'Properties'}
                    </span>
                    <Link
                      to={`/locations/${guide.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#D4AF6A]"
                    >
                      <span>View {guide.name} Guide</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    );
  }

  // Individual Location Landing Page (/locations/:slug)
  const localProperties = SAMPLE_PROPERTIES.filter(
    (p) => p.locationSlug === activeGuide.slug || p.provinceGroup === activeGuide.slug,
  );
  const otherLocations = LOCATION_GUIDES.filter((l) => l.slug !== activeGuide.slug);

  return (
    <main className="mx-auto max-w-[1280px] px-6 py-12 lg:px-10 lg:py-16">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#A3A098]">
        <Link to="/" className="hover:text-[#F4F2ED]">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/locations" className="hover:text-[#F4F2ED]">
          Locations
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#D4AF6A]">{activeGuide.name}</span>
      </nav>

      {/* Location Hero Split */}
      <section className="mt-8 grid grid-cols-1 items-stretch border hairline-border bg-[#131316] lg:grid-cols-12">
        <div className="flex flex-col justify-center p-8 lg:col-span-6 lg:p-12">
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4AF6A]">
            <MapPin className="h-3.5 w-3.5" />
            <span>{activeGuide.regionLabel}</span>
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-[#F4F2ED] sm:text-5xl">
            {activeGuide.headline}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A3A098]">{activeGuide.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={`/properties?location=${activeGuide.slug}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#D4AF6A] px-5 py-2.5 text-xs font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C282]"
            >
              <span>Filter {activeGuide.name} Listings</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact?mode=viewing"
              className="inline-flex min-h-[44px] items-center rounded-sm border hairline-border px-5 py-2.5 text-xs font-medium text-[#F4F2ED] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
            >
              Inquire About {activeGuide.name}
            </Link>
          </div>
        </div>
        <div className="min-h-[260px] border-t hairline-border lg:col-span-6 lg:border-t-0 lg:border-l">
          <ArchitecturalVisual
            imageSrc={activeGuide.heroImage}
            alt={activeGuide.headline}
            blueprintMode={activeGuide.heroBlueprint}
            priority
            className="h-full w-full"
          />
        </div>
      </section>

      {/* Local Market Characteristics */}
      <section className="mt-16">
        <h2 className="font-display text-3xl font-semibold text-[#F4F2ED]">
          Local Overview: {activeGuide.name}
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {activeGuide.localInsights.map((insight, idx) => (
            <div key={insight.title} className="border hairline-border bg-[#131316] p-7">
              <span className="font-mono text-xs text-[#D4AF6A]">0{idx + 1}.</span>
              <h3 className="mt-3 font-display text-2xl font-semibold text-[#F4F2ED]">
                {insight.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A3A098]">{insight.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories & Nearby Establishments */}
      <section className="mt-16 grid grid-cols-1 gap-8 border-y hairline-border py-12 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#F4F2ED]">
            Popular Property Types in {activeGuide.name}
          </h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {activeGuide.recommendedCategories.map((cat) => (
              <Link
                key={cat}
                to={`/properties?location=${activeGuide.slug}&type=${encodeURIComponent(cat)}`}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border hairline-border bg-[#131316] px-4 py-2 text-xs font-medium text-[#F4F2ED] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
              >
                <span>{cat}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#D4AF6A]" />
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold text-[#F4F2ED]">
            Key Establishments &amp; Access Corridors
          </h2>
          <ul className="mt-5 space-y-2.5 text-sm text-[#A3A098]">
            {activeGuide.nearbyEstablishments.map((place) => (
              <li key={place} className="border-b hairline-border pb-2 last:border-b-0">
                {place}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Associated Properties */}
      <section className="mt-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
              Sample Inventory
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F4F2ED]">
              Sample Properties in {activeGuide.name}
            </h2>
          </div>
          <Link
            to={`/properties?location=${activeGuide.slug}`}
            className="text-sm font-medium text-[#D4AF6A] hover:text-[#E2C282]"
          >
            Open in Full Catalog
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {localProperties.map((prop) => (
            <PropertyCard key={prop.slug} property={prop} />
          ))}
        </div>
      </section>

      {/* Internal links to other regions + Contact CTA */}
      <section className="mt-20 border hairline-border bg-[#111114] p-8 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[#F4F2ED]">
              Explore Nearby Markets or Schedule a Consultation
            </h2>
            <div className="mt-4 flex flex-wrap gap-4 text-xs">
              {otherLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  to={`/locations/${loc.slug}`}
                  className="font-medium text-[#A3A098] underline underline-offset-4 hover:text-[#D4AF6A]"
                >
                  Properties in {loc.name}
                </Link>
              ))}
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#D4AF6A] px-6 py-3 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C282] shrink-0"
          >
            <span>Contact {SITE_CONFIG.professionalName}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
