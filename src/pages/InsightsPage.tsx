import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ArchitecturalVisual } from '../components/ArchitecturalVisual';
import { INSIGHT_ARTICLES } from '../data/articles';
import { SITE_CONFIG } from '../data/siteConfig';
import { Link } from '../router/RouterContext';
import { applyRouteSeo, buildBreadcrumbSchema } from '../utils/seo';

export function InsightsPage({ slug }: { slug?: string }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const activeArticle = slug ? INSIGHT_ARTICLES.find((a) => a.slug === slug) : undefined;

  useEffect(() => {
    if (slug && activeArticle) {
      applyRouteSeo({
        title: `${activeArticle.title} | ${SITE_CONFIG.businessName}`,
        description: activeArticle.excerpt,
        path: `/insights/${activeArticle.slug}`,
        ogType: 'article',
        jsonLd: [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Insights', path: '/insights' },
            { name: activeArticle.title, path: `/insights/${activeArticle.slug}` },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: activeArticle.title,
            description: activeArticle.excerpt,
            datePublished: activeArticle.isoDate,
            author: {
              '@type': 'Person',
              name: activeArticle.author,
            },
            publisher: {
              '@type': 'Organization',
              name: SITE_CONFIG.businessName,
            },
          },
        ],
      });
    } else if (!slug) {
      applyRouteSeo({
        title: `Real Estate Insights & Buyer Guides | ${SITE_CONFIG.businessName}`,
        description:
          'Educational guides for Philippine homebuyers and investors covering Batangas real estate, condominium due diligence, acquisition costs, and location selection.',
        path: '/insights',
        jsonLd: [
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Real Estate Insights', path: '/insights' },
          ]),
        ],
      });
    }
  }, [slug, activeArticle]);

  if (slug && !activeArticle) {
    return (
      <main className="mx-auto max-w-[1280px] px-6 py-24 text-center lg:px-10">
        <h1 className="font-display text-4xl font-semibold text-[#F4F2ED]">Article Not Found</h1>
        <p className="mt-3 text-base text-[#A3A098]">
          The requested real estate guide could not be found.
        </p>
        <Link
          to="/insights"
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#D4AF6A] px-6 py-2.5 text-sm font-semibold text-[#0A0A0B]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Insights</span>
        </Link>
      </main>
    );
  }

  // Individual Article View (/insights/:slug)
  if (activeArticle) {
    const relatedArticles = INSIGHT_ARTICLES.filter((a) => a.slug !== activeArticle.slug).slice(
      0,
      3,
    );

    return (
      <main className="mx-auto max-w-[1280px] px-6 py-12 lg:px-10 lg:py-16">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-[#A3A098]"
        >
          <Link to="/" className="hover:text-[#F4F2ED]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/insights" className="hover:text-[#F4F2ED]">
            Insights
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#D4AF6A] truncate max-w-[260px]">{activeArticle.title}</span>
        </nav>

        <article className="mx-auto mt-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A3A098]">
            <span className="font-medium text-[#D4AF6A]">{activeArticle.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={activeArticle.isoDate}>{activeArticle.publishedDate}</time>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>By {activeArticle.author}</span>
          </div>

          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.12] text-[#F4F2ED] sm:text-5xl">
            {activeArticle.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#A3A098]">{activeArticle.excerpt}</p>

          <div className="mt-8 overflow-hidden border hairline-border bg-[#131316]">
            <ArchitecturalVisual
              imageSrc={activeArticle.featuredImage}
              alt={activeArticle.title}
              blueprintMode={activeArticle.blueprintMode}
              title={activeArticle.category}
              priority
              className="aspect-[16/9] w-full"
            />
          </div>

          <div className="mt-10 space-y-10">
            {activeArticle.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-semibold text-[#F4F2ED] sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#F4F2ED]/85">
                  {section.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Key Takeaways */}
          <aside className="mt-12 border hairline-border bg-[#131316] p-7">
            <h2 className="font-display text-2xl font-semibold text-[#F4F2ED]">Key Takeaways</h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#A3A098]">
              {activeArticle.keyTakeaways.map((point) => (
                <li key={point} className="border-b hairline-border pb-2.5 last:border-b-0 last:pb-0">
                  {point}
                </li>
              ))}
            </ul>
          </aside>

          {/* Article Contact CTA */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 border hairline-border bg-[#111114] p-7 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#F4F2ED]">
                Have Questions About Buying in Southern Luzon?
              </h2>
              <p className="mt-1 text-sm text-[#A3A098]">
                Connect with {SITE_CONFIG.professionalName} for sample property comparisons or a
                viewing schedule.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#D4AF6A] px-5 py-2.5 text-xs font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C282] shrink-0"
            >
              <span>Contact the Broker</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>

        {/* Related Articles */}
        <section className="mt-20 border-t hairline-border pt-14">
          <h2 className="font-display text-3xl font-semibold text-[#F4F2ED]">Related Guides</h2>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {relatedArticles.map((rel) => (
              <article
                key={rel.slug}
                className="group flex flex-col border hairline-border bg-[#131316] p-6 transition-colors hover:border-[#D4AF6A]/45"
              >
                <div className="flex items-center gap-2 text-xs text-[#A3A098]">
                  <span className="text-[#D4AF6A]">{rel.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{rel.readTime}</span>
                </div>
                <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#F4F2ED] group-hover:text-[#D4AF6A]">
                  <Link to={`/insights/${rel.slug}`}>{rel.title}</Link>
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#A3A098]">
                  {rel.excerpt}
                </p>
                <div className="mt-5 pt-3 border-t hairline-border">
                  <Link
                    to={`/insights/${rel.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4F2ED] hover:text-[#D4AF6A]"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#D4AF6A]" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    );
  }

  // Insights Index Page (/insights)
  const categories = ['All', ...Array.from(new Set(INSIGHT_ARTICLES.map((a) => a.category)))];
  const visibleArticles =
    selectedCategory === 'All'
      ? INSIGHT_ARTICLES
      : INSIGHT_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <main className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-20">
      <div className="border-b hairline-border pb-10">
        <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
          Editorial &amp; Search-Oriented Resources
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#F4F2ED] sm:text-5xl">
          Real Estate Insights
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A3A098]">
          Practical guides written to help Philippine homebuyers evaluate locations, condominium
          layouts, and total transaction costs before making an inquiry.
        </p>

        {/* Functional Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter insights by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[38px] rounded-sm border px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'border-[#D4AF6A] bg-[#D4AF6A] text-[#0A0A0B]'
                    : 'hairline-border bg-[#131316] text-[#A3A098] hover:text-[#F4F2ED]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visibleArticles.map((article) => (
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
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#A3A098]">
                <span className="text-[#D4AF6A]">{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-semibold leading-snug text-[#F4F2ED] transition-colors group-hover:text-[#D4AF6A]">
                <Link to={`/insights/${article.slug}`}>{article.title}</Link>
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#A3A098]">
                {article.excerpt}
              </p>
              <div className="mt-5 flex items-center justify-between border-t hairline-border pt-4 text-xs">
                <span className="text-[#A3A098]">By {article.author}</span>
                <Link
                  to={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#D4AF6A]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
