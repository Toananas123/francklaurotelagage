import { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowRight, TreePine } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { CITIES } from '../data/citiesData';

interface HeaderProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  overlay?: boolean;
}

const NAV_ITEMS = [
  { label: 'Accueil', route: '/' },
  { label: 'Élagage', route: '/elagage-abattage' },
  { label: 'Entretien', route: '/entretien-espaces-verts' },
  { label: 'Réalisations', route: '/realisations' },
  { label: 'Villes (77)', route: '/zone-intervention' },
];

export function Header({ currentRoute, onNavigate, overlay = false }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (route: string) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const isCityRoute = CITIES.some((c) => c.route === currentRoute);
  const transparentMode = overlay && !scrolled && !mobileOpen;

  return (
    <header
      className={`z-40 w-full transition-colors duration-200 ${
        overlay ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
      } ${
        transparentMode
          ? 'bg-transparent text-white border-b border-white/15'
          : 'bg-neutral-950/95 backdrop-blur-sm text-white border-b border-green-800/90 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          aria-label={SITE_INFO.brandName}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-green-700 text-white shrink-0">
            <TreePine className="w-5 h-5" />
          </span>
          <span className="font-display font-extrabold text-lg text-white tracking-tight">
            {SITE_INFO.brandName}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Navigation principale">
          {NAV_ITEMS.map((item) => {
            const active =
              currentRoute === item.route || (item.route === '/zone-intervention' && isCityRoute);
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.route);
                }}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded ${
                  active ? 'text-white' : 'text-neutral-200 hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-green-500" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact-devis"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/contact-devis');
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-green-700 hover:bg-green-800 active:bg-green-900 text-white text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Devis gratuit
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-neutral-950 border-t border-neutral-800 px-4 pt-3 pb-6 animate-reveal max-h-[80vh] overflow-y-auto">
          <nav className="flex flex-col divide-y divide-neutral-800" aria-label="Menu mobile">
            {NAV_ITEMS.map((item) => {
              const active =
                currentRoute === item.route || (item.route === '/zone-intervention' && isCityRoute);
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.route);
                  }}
                  className={`py-3.5 text-base font-medium flex items-center justify-between ${
                    active ? 'text-green-400' : 'text-neutral-100'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 opacity-60" />
                </a>
              );
            })}
            <a
              href="/contact-devis"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/contact-devis');
              }}
              className="py-3.5 text-base font-medium text-green-400 flex items-center justify-between"
            >
              <span>Demander un devis gratuit</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </nav>

          <div className="mt-5 pt-4 border-t border-neutral-800">
            <p className="text-xs font-medium text-neutral-400 mb-2.5">
              Villes d’intervention en Seine-et-Marne (77)
            </p>
            <div className="grid grid-cols-2 gap-2">
              {CITIES.map((city) => (
                <a
                  key={city.slug}
                  href={city.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(city.route);
                  }}
                  className={`text-sm py-2 px-3 rounded-sm bg-neutral-900 hover:bg-green-800 transition-colors ${
                    currentRoute === city.route ? 'bg-green-800 text-white font-medium' : 'text-neutral-200'
                  }`}
                >
                  {city.name}
                </a>
              ))}
            </div>

            <a
              href={SITE_INFO.phoneHref}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-green-700 hover:bg-green-800 text-white font-medium rounded-sm text-base tabular-nums"
            >
              <Phone className="w-4 h-4" />
              Appeler {SITE_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
