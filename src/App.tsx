import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { StickyMobileBar } from './components/StickyMobileBar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { LocationsPage } from './pages/LocationsPage';
import { PropertiesPage } from './pages/PropertiesPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { Link, RouterProvider, useRouter } from './router/RouterContext';

function RouteView() {
  const { pathname } = useRouter();

  if (pathname === '/') {
    return <HomePage />;
  }

  if (pathname === '/properties') {
    return <PropertiesPage />;
  }

  if (pathname.startsWith('/properties/')) {
    const slug = pathname.replace('/properties/', '').split('/')[0];
    return <PropertyDetailPage slug={slug} />;
  }

  if (pathname === '/about') {
    return <AboutPage />;
  }

  if (pathname === '/locations') {
    return <LocationsPage />;
  }

  if (pathname.startsWith('/locations/')) {
    const slug = pathname.replace('/locations/', '').split('/')[0];
    return <LocationsPage slug={slug} />;
  }

  if (pathname === '/insights') {
    return <InsightsPage />;
  }

  if (pathname.startsWith('/insights/')) {
    const slug = pathname.replace('/insights/', '').split('/')[0];
    return <InsightsPage slug={slug} />;
  }

  if (pathname === '/contact') {
    return <ContactPage />;
  }

  return (
    <main className="mx-auto max-w-[1280px] px-6 py-24 text-center lg:px-10">
      <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">404</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-[#F4F2ED]">
        Page Not Found
      </h1>
      <p className="mt-3 text-base text-[#A3A098]">
        The requested page is unavailable. Return to the homepage or explore available sample
        properties.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center rounded-sm bg-[#D4AF6A] px-6 py-2.5 text-sm font-semibold text-[#0A0A0B]"
        >
          Go to Homepage
        </Link>
        <Link
          to="/properties"
          className="inline-flex min-h-[44px] items-center rounded-sm border hairline-border px-6 py-2.5 text-sm font-medium text-[#F4F2ED] hover:border-[#D4AF6A]"
        >
          Browse Properties
        </Link>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <div className="flex min-h-screen flex-col bg-[#0A0A0B] text-[#F4F2ED]">
        <Navbar />
        <div className="flex-1">
          <RouteView />
        </div>
        <Footer />
        <StickyMobileBar />
      </div>
    </RouterProvider>
  );
}
