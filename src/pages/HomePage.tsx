import { ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { ArchitecturalVisual } from '../components/ArchitecturalVisual';
import { PropertyCard } from '../components/PropertyCard';
import { INSIGHT_ARTICLES } from '../data/articles';
import { LOCATION_GUIDES } from '../data/locations';
import { SAMPLE_PROPERTIES } from '../data/properties';
import {
  BROKER_BUSINESS_CARD_URL,
  BROKER_PORTRAIT_URL,
  HERO_RESIDENCE_URL,
  SITE_CONFIG,
} from '../data/siteConfig';
import { Link, useRouter } from '../router/RouterContext';
import { PropertyType } from '../types/realEstate';
import { trackEvent } from '../utils/analytics';
import { applyRouteSeo, buildBreadcrumbSchema } from '../utils/seo';

const PROPERTY_CATEGORIES: {
  type: PropertyType;
  summary: string;
}[] = [
  {
    type: 'Condominium',
    summary: 'Low-maintenance urban residences positioned near schools, hospitals, and retail centers.',
  },
  {
    type: 'House & Lot',
    summary: 'Single-detached family homes inside gated subdivisions and coastal residential enclaves.',
  },
  {
    type: 'Townhouse',
    summary: 'Multi-level modern row homes balancing efficient layouts with commuter convenience.',
  },
  {
    type: 'Residential Lot',
    summary: 'Titled residential parcels suited for custom home builds and long-term land banking.',
  },
];

export function HomePage() {
  const { navigate } = useRouter();
  const [searchKeyword, setSearchKeyword] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const [searchType, setSearchType] = useState('');
  const [searchBudget, setSearchBudget] = useState('');

  useEffect(() => {
    applyRouteSeo({
      title: 'Fortis Realty | Real Estate in Lipa City & Batangas',
      description:
        'Explore thoughtfully selected residential properties, condominiums, and land opportunities across Lipa City, Batangas, Laguna, Cavite, and Metro Manila with Fortis Realty.',
      path: '/',
      jsonLd: [buildBreadcrumbSchema([{ name: 'Home', path: '/' }])],
    });
  }, []);

  const featuredProperties = SAMPLE_PROPERTIES.filter((p) => p.featured).slice(0, 3);
  const latestArticles = INSIGHT_ARTICLES.slice(0, 3);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchKeyword.trim()) params.set('q', searchKeyword.trim());
    if (searchLocation) params.set('location', searchLocation);
    if (searchType) params.set('type', searchType);
    if (searchBudget) params.set('maxPrice', searchBudget);
    const qs = params.toString();
    navigate(`/properties${qs ? `?${qs}` : ''}`);
  };

  return (
    <main>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b hairline-border bg-[#0A0A0B]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-16 lg:col-span-6 lg:px-10 lg:py-24">
            <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
              {SITE_CONFIG.primaryLocation} · Demonstration Prototype
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#F4F2ED] sm:text-5xl lg:text-[3.5rem]">
              {SITE_CONFIG.hero.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A3A098] sm:text-lg">
              {SITE_CONFIG.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/properties"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[#D4AF6A] px-6 py-3 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C282] whitespace-nowrap"
              >
                <span>{SITE_CONFIG.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                onClick={() => trackEvent('property_inquiry_click', { channel: 'hero_secondary' })}
                className="inline-flex min-h-[46px] items-center rounded-sm border hairline-border px-6 py-3 text-sm font-medium text-[#F4F2ED] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A] whitespace-nowrap"
              >
                {SITE_CONFIG.hero.secondaryCta}
              </Link>
            </div>
          </div>

          <div className="relative min-h-[300px] border-t hairline-border lg:col-span-6 lg:min-h-[540px] lg:border-t-0 lg:border-l">
            <ArchitecturalVisual
              imageSrc={HERO_RESIDENCE_URL}
              alt="Contemporary tropical residence illuminated at twilight in Batangas"
              blueprintMode="residence-plan"
              priority
              className="h-full w-full lg:absolute lg:inset-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#0A0A0B]/40 lg:via-transparent lg:to-transparent"
            />
          </div>
        </div>

        {/* 2. Property Search Interface */}
        <div className="border-t hairline-border bg-[#111114]">
          <form
            onSubmit={handleSearchSubmit}
            aria-label="Property search"
            className="mx-auto grid max-w-[1280px] grid-cols-1 gap-4 px-6 py-6 sm:grid-cols-2 lg:grid-cols-12 lg:items-end lg:px-10"
          >
            <div className="lg:col-span-4">
              <label htmlFor="home-search-q" className="block text-xs font-medium text-[#A3A098]">
                Keyword or Neighborhood
              </label>
              <div className="relative mt-1.5">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A3A098]" />
                <input
                  id="home-search-q"
                  type="text"
                  placeholder="e.g., Lipa, Nuvali, Courtyard"
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className="w-full rounded-sm border hairline-border bg-[#0A0A0B] py-2.5 pr-3.5 pl-10 text-sm text-[#F4F2ED] placeholder:text-[#A3A098]/50 focus:border-[#D4AF6A] focus:outline-none"
                />
              </div>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="home-search-loc" className="block text-xs font-medium text-[#A3A098]">
                Location
              </label>
              <select
                id="home-search-loc"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="mt-1.5 w-full rounded-sm border hairline-border bg-[#0A0A0B] px-3 py-2.5 text-sm text-[#F4F2ED] focus:border-[#D4AF6A] focus:outline-none"
              >
                <option value="">All Locations</option>
                <option value="lipa-city">Lipa City</option>
                <option value="batangas">Batangas</option>
                <option value="laguna">Laguna</option>
                <option value="cavite">Cavite</option>
                <option value="metro-manila">Metro Manila</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="home-search-type" className="block text-xs font-medium text-[#A3A098]">
                Property Type
              </label>
              <select
                id="home-search-type"
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
                className="mt-1.5 w-full rounded-sm border hairline-border bg-[#0A0A0B] px-3 py-2.5 text-sm text-[#F4F2ED] focus:border-[#D4AF6A] focus:outline-none"
              >
                <option value="">All Types</option>
                <option value="Condominium">Condominium</option>
                <option value="House & Lot">House &amp; Lot</option>
                <option value="Townhouse">Townhouse</option>
                <option value="Residential Lot">Residential Lot</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="home-search-max" className="block text-xs font-medium text-[#A3A098]">
                Maximum Price
              </label>
              <select
                id="home-search-max"
                value={searchBudget}
                onChange={(e) => setSearchBudget(e.target.value)}
                className="mt-1.5 w-full rounded-sm border hairline-border bg-[#0A0A0B] px-3 py-2.5 text-sm text-[#F4F2ED] tabular-nums focus:border-[#D4AF6A] focus:outline-none"
              >
                <option value="">No Maximum</option>
                <option value="6000000">Up to ₱6,000,000</option>
                <option value="10000000">Up to ₱10,000,000</option>
                <option value="15000000">Up to ₱15,000,000</option>
                <option value="20000000">Up to ₱20,000,000</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                className="flex min-h-[42px] w-full items-center justify-center rounded-sm bg-[#F4F2ED] px-4 py-2.5 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#D4AF6A] whitespace-nowrap"
              >
                Search Listings
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 3. Featured Properties */}
      <section className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
              Curated Sample Portfolio
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F4F2ED] sm:text-4xl">
              Featured Properties
            </h2>
          </div>
          <Link
            to="/properties"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D4AF6A] transition-colors hover:text-[#E2C282] whitespace-nowrap"
          >
            <span>View All {SAMPLE_PROPERTIES.length} Sample Listings</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>
      </section>

      {/* 4. Property Categories */}
      <section className="border-y hairline-border bg-[#0E0E11]">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
              Browse by Classification
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F4F2ED] sm:text-4xl">
              Property Categories
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px bg-[#F4F2ED]/10 sm:grid-cols-2 lg:grid-cols-4 border hairline-border">
            {PROPERTY_CATEGORIES.map((category, idx) => {
              const count = SAMPLE_PROPERTIES.filter((p) => p.type === category.type).length;
              return (
                <Link
                  key={category.type}
                  to={`/properties?type=${encodeURIComponent(category.type)}`}
                  className="group flex flex-col justify-between bg-[#0E0E11] p-7 transition-colors hover:bg-[#141418]"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#A3A098] tabular-nums">
                      <span>0{idx + 1}.</span>
                      <span>
                        {count} {count === 1 ? 'Sample Listing' : 'Sample Listings'}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-[#F4F2ED] transition-colors group-hover:text-[#D4AF6A]">
                      {category.type}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A3A098]">
                      {category.summary}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF6A]">
                    <span>Explore {category.type}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. About the Broker */}
      <section className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden border hairline-border bg-[#131316]">
              <ArchitecturalVisual
                imageSrc={BROKER_PORTRAIT_URL}
                alt={`${SITE_CONFIG.fullCardName}, ${SITE_CONFIG.professionalPosition}`}
                blueprintMode="residence-plan"
                imgClassName="object-top"
                className="aspect-square w-full"
              />
            </div>

            <div className="border hairline-border bg-[#131316] p-4">
              <div className="mb-2.5 flex items-center justify-between text-xs text-[#A3A098]">
                <span className="font-medium text-[#D4AF6A]">Broker Business Card</span>
                <span className="tabular-nums">REB {SITE_CONFIG.rebLicense}</span>
              </div>
              <Link to="/about" className="block overflow-hidden border hairline-border bg-[#0A0A0B]">
                <img
                  src={BROKER_BUSINESS_CARD_URL}
                  alt={`Official business card of ${SITE_CONFIG.fullCardName}, ${SITE_CONFIG.businessName}`}
                  referrerPolicy="no-referrer"
                  className="block h-auto w-full object-contain"
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
              {SITE_CONFIG.professionalPosition}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#F4F2ED] sm:text-4xl">
              {SITE_CONFIG.fullCardName} — Personal Guidance Backed by Local Clarity
            </h2>
            <p className="mt-2 text-xs font-mono tracking-wide text-[#D4AF6A]">
              {SITE_CONFIG.designations} · REB LICENSE: {SITE_CONFIG.rebLicense}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A3A098]">
              Leading {SITE_CONFIG.businessName} from {SITE_CONFIG.primaryLocation},{' '}
              {SITE_CONFIG.professionalName} works closely with homebuyers, relocating families, and
              long-term investors across Batangas, Laguna, Cavite, and selected areas of Metro
              Manila. Every consultation begins with your commute priorities, practical budget, and
              neighborhood fit.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A3A098]">
              Whether comparing two-bedroom condominiums in Lipa City or single-detached residences
              in Southern Luzon, clients receive transparent walkthroughs and structured property
              briefs before making a commitment.
            </p>

            <dl className="mt-8 grid grid-cols-1 gap-6 border-y hairline-border py-6 sm:grid-cols-3">
              <div>
                <dt className="text-xs text-[#A3A098]">Office Base</dt>
                <dd className="mt-1 text-sm font-medium text-[#F4F2ED]">
                  San Sebastian, Lipa City
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#A3A098]">Regional Coverage</dt>
                <dd className="mt-1 text-sm font-medium text-[#F4F2ED]">
                  Batangas, Laguna &amp; Cavite
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#A3A098]">Direct Mobile</dt>
                <dd className="mt-1 text-sm font-medium text-[#F4F2ED] tabular-nums">
                  {SITE_CONFIG.contact.phoneDisplay}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border hairline-border px-5 py-2.5 text-sm font-medium text-[#F4F2ED] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
              >
                <span>Read Broker Profile</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="text-sm font-medium text-[#D4AF6A] transition-colors hover:text-[#E2C282]"
              >
                Request a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why Work With This Broker */}
      <section className="border-y hairline-border bg-[#0E0E11]">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
              Advisory Standards
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F4F2ED] sm:text-4xl">
              Why Work With {SITE_CONFIG.businessName}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {SITE_CONFIG.whyWorkPillars.map((pillar) => (
              <div
                key={pillar.index}
                className="border hairline-border bg-[#131316] p-7 sm:p-8"
              >
                <span className="font-mono text-xs font-medium text-[#D4AF6A]">
                  {pillar.index}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#F4F2ED]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A3A098]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Areas Served */}
      <section className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
              Local Market Pages
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F4F2ED] sm:text-4xl">
              Areas Served
            </h2>
          </div>
          <Link
            to="/locations"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D4AF6A] transition-colors hover:text-[#E2C282]"
          >
            <span>Explore Regional Guides</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {LOCATION_GUIDES.map((loc) => {
            const count = SAMPLE_PROPERTIES.filter(
              (p) => p.locationSlug === loc.slug || p.provinceGroup === loc.slug,
            ).length;
            return (
              <Link
                key={loc.slug}
                to={`/locations/${loc.slug}`}
                className="group flex flex-col justify-between border hairline-border bg-[#131316] p-6 transition-colors hover:border-[#D4AF6A]/45"
              >
                <div>
                  <p className="text-xs text-[#A3A098]">{loc.regionLabel}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#F4F2ED] transition-colors group-hover:text-[#D4AF6A]">
                    {loc.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A098] line-clamp-3">
                    {loc.intro}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t hairline-border pt-4 text-xs">
                  <span className="text-[#A3A098] tabular-nums">
                    {count} Related Sample {count === 1 ? 'Listing' : 'Listings'}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#D4AF6A]" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 8. Sample Testimonials (Clearly Labeled) */}
      <section className="border-y hairline-border bg-[#0E0E11]">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
                Client Perspectives · Sample Demonstration Content
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#F4F2ED] sm:text-4xl">
                How Guided Property Search Helps Buyers
              </h2>
            </div>
            <p className="text-xs text-[#A3A098]">
              Illustrative client scenarios shown for layout demonstration.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {SITE_CONFIG.sampleTestimonials.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between border hairline-border bg-[#131316] p-7"
              >
                <p className="text-sm leading-relaxed text-[#F4F2ED]/90">“{item.quote}”</p>
                <footer className="mt-6 border-t hairline-border pt-4">
                  <p className="text-sm font-semibold text-[#F4F2ED]">{item.name}</p>
                  <p className="mt-0.5 text-xs text-[#D4AF6A]">{item.role}</p>
                  <p className="mt-1 text-xs text-[#A3A098]">{item.context}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Latest Real Estate Insights */}
      <section className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
              Buyer Education &amp; Local Insights
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F4F2ED] sm:text-4xl">
              Latest Real Estate Insights
            </h2>
          </div>
          <Link
            to="/insights"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D4AF6A] transition-colors hover:text-[#E2C282]"
          >
            <span>Read All {INSIGHT_ARTICLES.length} Guides</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {latestArticles.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col border hairline-border bg-[#131316] transition-colors hover:border-[#D4AF6A]/45"
            >
              <Link to={`/insights/${article.slug}`} className="block overflow-hidden">
                <ArchitecturalVisual
                  imageSrc={article.featuredImage}
                  alt={article.title}
                  blueprintMode={article.blueprintMode}
                  title={article.category}
                  className="aspect-[4/3] w-full"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-[#A3A098]">
                  <span className="text-[#D4AF6A]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="mt-2.5 font-display text-2xl font-semibold leading-snug text-[#F4F2ED] transition-colors group-hover:text-[#D4AF6A]">
                  <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#A3A098]">
                  {article.excerpt}
                </p>
                <div className="mt-5 pt-3 border-t hairline-border">
                  <Link
                    to={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4F2ED] transition-colors hover:text-[#D4AF6A]"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#D4AF6A]" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 10. Contact CTA */}
      <section className="border-t hairline-border bg-[#111114]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-6 py-16 lg:flex-row lg:items-center lg:px-10 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
              Direct Property Consultation
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F4F2ED] sm:text-4xl">
              Planning a Viewing in Lipa City, Batangas, Laguna, or Cavite?
            </h2>
            <p className="mt-3 text-base text-[#A3A098]">
              Share your target location, timeline, and preferred property type to receive a curated
              shortlist or schedule a private site tour.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/contact?mode=viewing"
              onClick={() => trackEvent('property_inquiry_click', { channel: 'home_bottom_cta' })}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[#D4AF6A] px-6 py-3 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C282] whitespace-nowrap"
            >
              <span>Schedule a Viewing</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { channel: 'home_bottom_cta' })}
              className="inline-flex min-h-[46px] items-center rounded-sm border hairline-border px-6 py-3 text-sm font-medium text-[#F4F2ED] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A] whitespace-nowrap"
            >
              WhatsApp Inquiry (Demo)
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
