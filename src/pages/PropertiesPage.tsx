import { RotateCcw, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { PropertyCard } from '../components/PropertyCard';
import { SAMPLE_PROPERTIES } from '../data/properties';
import { useRouter } from '../router/RouterContext';
import { applyRouteSeo, buildBreadcrumbSchema } from '../utils/seo';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'area-desc';

export function PropertiesPage() {
  const { searchParams, navigate } = useRouter();

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [selectedType, setSelectedType] = useState(searchParams.get('type') ?? '');
  const [selectedLocation, setSelectedLocation] = useState(searchParams.get('location') ?? '');
  const [selectedStatus, setSelectedStatus] = useState(searchParams.get('status') ?? '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') ?? '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') ?? '');
  const [sortBy, setSortBy] = useState<SortOption>(
    (searchParams.get('sort') as SortOption) || 'featured',
  );

  // Sync local filter state when URL search params change via navigation
  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
    setSelectedType(searchParams.get('type') ?? '');
    setSelectedLocation(searchParams.get('location') ?? '');
    setSelectedStatus(searchParams.get('status') ?? '');
    setMinPrice(searchParams.get('minPrice') ?? '');
    setMaxPrice(searchParams.get('maxPrice') ?? '');
    setSortBy((searchParams.get('sort') as SortOption) || 'featured');
  }, [searchParams]);

  useEffect(() => {
    applyRouteSeo({
      title: 'Properties for Sale in Batangas, Laguna & Cavite | Fortis Realty',
      description:
        'Browse sample condominiums, house and lots, townhomes, and residential lots across Lipa City, Batangas, Laguna, Cavite, and Metro Manila.',
      path: '/properties',
      jsonLd: [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Properties', path: '/properties' },
        ]),
      ],
    });
  }, []);

  const syncUrl = (overrides: Record<string, string>) => {
    const nextState: Record<string, string> = {
      q: query,
      type: selectedType,
      location: selectedLocation,
      status: selectedStatus,
      minPrice,
      maxPrice,
      sort: sortBy === 'featured' ? '' : sortBy,
      ...overrides,
    };

    const params = new URLSearchParams();
    Object.entries(nextState).forEach(([k, v]) => {
      if (v && v.trim()) params.set(k, v.trim());
    });
    const qs = params.toString();
    navigate(`/properties${qs ? `?${qs}` : ''}`, { replace: true, preserveScroll: true });
  };

  const filteredProperties = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    const min = minPrice ? Number(minPrice) : null;
    const max = maxPrice ? Number(maxPrice) : null;

    const list = SAMPLE_PROPERTIES.filter((prop) => {
      if (
        qLower &&
        !prop.name.toLowerCase().includes(qLower) &&
        !prop.locationLabel.toLowerCase().includes(qLower) &&
        !prop.type.toLowerCase().includes(qLower)
      ) {
        return false;
      }

      if (selectedType && prop.type !== selectedType) return false;

      if (selectedLocation) {
        const matchesDirect = prop.locationSlug === selectedLocation;
        const matchesBatangas =
          selectedLocation === 'batangas' &&
          (prop.locationSlug === 'lipa-city' || prop.locationSlug === 'batangas');
        if (!matchesDirect && !matchesBatangas) return false;
      }

      if (selectedStatus && prop.status !== selectedStatus) return false;
      if (min !== null && !Number.isNaN(min) && prop.price < min) return false;
      if (max !== null && !Number.isNaN(max) && prop.price > max) return false;

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'area-desc') {
      sorted.sort(
        (a, b) =>
          (b.lotAreaSqm ?? b.floorAreaSqm) - (a.lotAreaSqm ?? a.floorAreaSqm),
      );
    } else {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return sorted;
  }, [query, selectedType, selectedLocation, selectedStatus, minPrice, maxPrice, sortBy]);

  const hasActiveFilters = Boolean(
    query || selectedType || selectedLocation || selectedStatus || minPrice || maxPrice,
  );

  const resetAll = () => {
    setQuery('');
    setSelectedType('');
    setSelectedLocation('');
    setSelectedStatus('');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('featured');
    navigate('/properties', { replace: true, preserveScroll: true });
  };

  return (
    <main className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-20">
      {/* Header */}
      <div className="border-b hairline-border pb-10">
        <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
          Sample Residential Catalog
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#F4F2ED] sm:text-5xl">
          Available Properties
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A3A098]">
          Filter sample condominiums, house and lots, townhouses, and titled residential parcels
          across Lipa City, Batangas, Laguna, Cavite, and Metro Manila. All listings shown are
          sample demonstration inventory.
        </p>
      </div>

      {/* Interactive Filter Console */}
      <section aria-label="Property filters" className="mt-8 border hairline-border bg-[#131316] p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {/* Search */}
          <div className="lg:col-span-4">
            <label htmlFor="filter-q" className="block text-xs font-medium text-[#A3A098]">
              Property Name or Location
            </label>
            <div className="relative mt-1.5">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A3A098]" />
              <input
                id="filter-q"
                type="text"
                placeholder="Search Lipa, Nuvali, Nasugbu..."
                value={query}
                onChange={(e) => {
                  const val = e.target.value;
                  setQuery(val);
                  syncUrl({ q: val });
                }}
                className="w-full rounded-sm border hairline-border bg-[#0A0A0B] py-2.5 pr-3.5 pl-10 text-sm text-[#F4F2ED] placeholder:text-[#A3A098]/45 focus:border-[#D4AF6A] focus:outline-none"
              />
            </div>
          </div>

          {/* Type */}
          <div className="lg:col-span-2">
            <label htmlFor="filter-type" className="block text-xs font-medium text-[#A3A098]">
              Property Type
            </label>
            <select
              id="filter-type"
              value={selectedType}
              onChange={(e) => {
                const val = e.target.value;
                setSelectedType(val);
                syncUrl({ type: val });
              }}
              className="mt-1.5 w-full rounded-sm border hairline-border bg-[#0A0A0B] px-3 py-2.5 text-sm text-[#F4F2ED] focus:border-[#D4AF6A] focus:outline-none"
            >
              <option value="">All Types</option>
              <option value="Condominium">Condominium</option>
              <option value="House & Lot">House &amp; Lot</option>
              <option value="Townhouse">Townhouse</option>
              <option value="Residential Lot">Residential Lot</option>
            </select>
          </div>

          {/* Location */}
          <div className="lg:col-span-2">
            <label htmlFor="filter-location" className="block text-xs font-medium text-[#A3A098]">
              Location
            </label>
            <select
              id="filter-location"
              value={selectedLocation}
              onChange={(e) => {
                const val = e.target.value;
                setSelectedLocation(val);
                syncUrl({ location: val });
              }}
              className="mt-1.5 w-full rounded-sm border hairline-border bg-[#0A0A0B] px-3 py-2.5 text-sm text-[#F4F2ED] focus:border-[#D4AF6A] focus:outline-none"
            >
              <option value="">All Locations</option>
              <option value="lipa-city">Lipa City</option>
              <option value="batangas">Batangas (All)</option>
              <option value="laguna">Laguna</option>
              <option value="cavite">Cavite</option>
              <option value="metro-manila">Metro Manila</option>
            </select>
          </div>

          {/* Status */}
          <div className="lg:col-span-2">
            <label htmlFor="filter-status" className="block text-xs font-medium text-[#A3A098]">
              Status
            </label>
            <select
              id="filter-status"
              value={selectedStatus}
              onChange={(e) => {
                const val = e.target.value;
                setSelectedStatus(val);
                syncUrl({ status: val });
              }}
              className="mt-1.5 w-full rounded-sm border hairline-border bg-[#0A0A0B] px-3 py-2.5 text-sm text-[#F4F2ED] focus:border-[#D4AF6A] focus:outline-none"
            >
              <option value="">All Statuses</option>
              <option value="Available">Available</option>
              <option value="Pre-Selling">Pre-Selling</option>
              <option value="Reserved">Reserved</option>
            </select>
          </div>

          {/* Sort */}
          <div className="lg:col-span-2">
            <label htmlFor="filter-sort" className="block text-xs font-medium text-[#A3A098]">
              Sort Order
            </label>
            <select
              id="filter-sort"
              value={sortBy}
              onChange={(e) => {
                const val = e.target.value as SortOption;
                setSortBy(val);
                syncUrl({ sort: val === 'featured' ? '' : val });
              }}
              className="mt-1.5 w-full rounded-sm border hairline-border bg-[#0A0A0B] px-3 py-2.5 text-sm text-[#F4F2ED] focus:border-[#D4AF6A] focus:outline-none"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="area-desc">Largest Area</option>
            </select>
          </div>
        </div>

        {/* Min / Max Price Row */}
        <div className="mt-4 grid grid-cols-1 gap-4 border-t hairline-border pt-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <label htmlFor="filter-min-price" className="block text-xs font-medium text-[#A3A098]">
              Minimum Price (₱)
            </label>
            <input
              id="filter-min-price"
              type="number"
              min={0}
              step={500000}
              placeholder="e.g., 3000000"
              value={minPrice}
              onChange={(e) => {
                const val = e.target.value;
                setMinPrice(val);
                syncUrl({ minPrice: val });
              }}
              className="mt-1.5 w-full rounded-sm border hairline-border bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F4F2ED] tabular-nums placeholder:text-[#A3A098]/45 focus:border-[#D4AF6A] focus:outline-none"
            />
          </div>

          <div className="lg:col-span-3">
            <label htmlFor="filter-max-price" className="block text-xs font-medium text-[#A3A098]">
              Maximum Price (₱)
            </label>
            <input
              id="filter-max-price"
              type="number"
              min={0}
              step={500000}
              placeholder="e.g., 15000000"
              value={maxPrice}
              onChange={(e) => {
                const val = e.target.value;
                setMaxPrice(val);
                syncUrl({ maxPrice: val });
              }}
              className="mt-1.5 w-full rounded-sm border hairline-border bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F4F2ED] tabular-nums placeholder:text-[#A3A098]/45 focus:border-[#D4AF6A] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between gap-4 sm:col-span-2 lg:col-span-6">
            <p className="text-sm text-[#A3A098] tabular-nums">
              Showing <span className="font-semibold text-[#F4F2ED]">{filteredProperties.length}</span>{' '}
              of {SAMPLE_PROPERTIES.length} sample listings
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border hairline-border px-3.5 py-1.5 text-xs font-medium text-[#F4F2ED] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A] whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Grid / Empty State */}
      {filteredProperties.length === 0 ? (
        <div className="mt-12 border hairline-border bg-[#131316] px-6 py-16 text-center">
          <h2 className="font-display text-2xl font-semibold text-[#F4F2ED]">
            No Matching Sample Properties
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#A3A098]">
            Try broadening your price bounds or clearing the selected location or property type
            filter.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#D4AF6A] px-5 py-2.5 text-xs font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C282]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Show All Properties</span>
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProperties.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>
      )}
    </main>
  );
}
