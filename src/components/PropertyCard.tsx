import { ArrowUpRight } from 'lucide-react';
import { formatPhp } from '../data/properties';
import { Link } from '../router/RouterContext';
import { PropertyItem } from '../types/realEstate';
import { ArchitecturalVisual } from './ArchitecturalVisual';

interface PropertyCardProps {
  property: PropertyItem;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const statusTextColor =
    property.status === 'Available'
      ? 'text-[#D4AF6A]'
      : property.status === 'Pre-Selling'
        ? 'text-[#E2C282]'
        : 'text-[#A3A098]';

  return (
    <article className="group flex flex-col border hairline-border bg-[#131316] transition-colors duration-200 hover:border-[#D4AF6A]/45">
      <Link to={`/properties/${property.slug}`} className="block overflow-hidden">
        <ArchitecturalVisual
          imageSrc={property.primaryImage}
          alt={`${property.name} in ${property.locationLabel}`}
          blueprintMode={property.primaryBlueprint}
          title={property.name}
          subtitle={property.type}
          className="aspect-[4/3] w-full"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        {/* Zero-pill unboxed metadata */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#A3A098]">
          <span>{property.type}</span>
          <span aria-hidden="true">·</span>
          <span className={`font-medium ${statusTextColor}`}>{property.status}</span>
          <span aria-hidden="true">·</span>
          <span>Sample</span>
        </div>

        <h3 className="mt-2.5 font-display text-2xl font-semibold leading-snug text-[#F4F2ED] transition-colors group-hover:text-[#D4AF6A]">
          <Link to={`/properties/${property.slug}`}>{property.name}</Link>
        </h3>

        <p className="mt-1 text-sm text-[#A3A098]">{property.locationLabel}</p>

        <p className="mt-4 text-xl font-semibold tracking-tight text-[#F4F2ED] tabular-nums">
          {formatPhp(property.price)}
        </p>

        {/* Clean hairline spec strip */}
        <dl className="mt-5 grid grid-cols-3 gap-3 border-t hairline-border pt-4 text-xs tabular-nums">
          <div>
            <dt className="text-[#A3A098]">Bedrooms</dt>
            <dd className="mt-0.5 font-medium text-[#F4F2ED]">
              {property.bedrooms > 0 ? property.bedrooms : '—'}
            </dd>
          </div>
          <div>
            <dt className="text-[#A3A098]">Bathrooms</dt>
            <dd className="mt-0.5 font-medium text-[#F4F2ED]">
              {property.bathrooms > 0 ? property.bathrooms : '—'}
            </dd>
          </div>
          <div>
            <dt className="text-[#A3A098]">
              {property.type === 'Residential Lot' ? 'Lot Area' : 'Floor Area'}
            </dt>
            <dd className="mt-0.5 font-medium text-[#F4F2ED]">
              {property.type === 'Residential Lot'
                ? `${property.lotAreaSqm ?? property.floorAreaSqm} sqm`
                : `${property.floorAreaSqm} sqm`}
            </dd>
          </div>
        </dl>

        <div className="mt-6 pt-1">
          <Link
            to={`/properties/${property.slug}`}
            className="inline-flex min-h-[42px] w-full items-center justify-between rounded-sm border hairline-border px-4 py-2.5 text-xs font-semibold text-[#F4F2ED] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
          >
            <span>View Property Details</span>
            <ArrowUpRight className="h-4 w-4 text-[#D4AF6A]" />
          </Link>
        </div>
      </div>
    </article>
  );
}
