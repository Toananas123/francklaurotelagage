import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { CertificationsStrip } from './components/CertificationsStrip';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServiceAreaPage } from './pages/ServiceAreaPage';
import { CitySeoPageView } from './pages/CitySeoPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { getCityByRoute } from './data/citiesData';
import { HOME_FAQS } from './data/siteData';
import { applyPageSeo } from './utils/seo';

function normalizeRoute(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export default function App() {
  const [route, setRoute] = useState<string>(() => normalizeRoute(window.location.pathname));

  const navigate = useCallback((nextRoute: string) => {
    const normalized = normalizeRoute(nextRoute);
    if (normalized !== window.location.pathname) {
      window.history.pushState({}, '', normalized);
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const cityPage = getCityByRoute(route);

    if (cityPage) {
      applyPageSeo({
        title: cityPage.seoTitle,
        description: cityPage.metaDescription,
        route: cityPage.route,
        city: cityPage,
        breadcrumbs: [
          { name: 'Accueil', route: '/' },
          { name: 'Zone d’intervention', route: '/zone-intervention' },
          { name: `Élagueur ${cityPage.name}`, route: cityPage.route },
        ],
        faqs: cityPage.faqs,
      });
      return;
    }

    switch (route) {
      case '/elagage-abattage':
        applyPageSeo({
          title: 'Élagage, Abattage & Dessouchage (77) | Franck Laurot Élagage',
          description:
            'Élagage raisonné sur corde, abattage et démontage délicat par rétention, urgences tempête et dessouchage en Seine-et-Marne (77). 07 86 28 65 38.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Élagage et abattage', route: '/elagage-abattage' },
          ],
        });
        break;
      case '/entretien-espaces-verts':
        applyPageSeo({
          title: 'Taille de Haies, Débroussaillage & Broyage (77) | Franck Laurot',
          description:
            'Taille de haies et arbustes, remise en état et débroussaillage de terrains, broyage de branches BRF et évacuation de déchets verts en Seine-et-Marne (77). 07 86 28 65 38.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Entretien & haies', route: '/entretien-espaces-verts' },
          ],
        });
        break;
      case '/realisations':
        applyPageSeo({
          title: 'Nos Réalisations Élagage & Abattage (77) | Franck Laurot Élagage',
          description:
            'Découvrez nos chantiers d’élagage raisonné, démontage par rétention, rognage de souches, taille de haies et débroussaillage en Seine-et-Marne (77).',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Nos réalisations', route: '/realisations' },
          ],
        });
        break;
      case '/zone-intervention':
        applyPageSeo({
          title: 'Zone d’Intervention Seine-et-Marne (77) | Franck Laurot Élagage',
          description:
            'Combs-la-Ville, Savigny-le-Temple, Melun, Pontault-Combault, Fontainebleau, Avon, Torcy, Lagny-sur-Marne, Chelles et Meaux. Devis gratuit : 07 86 28 65 38.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Zone d’intervention', route: '/zone-intervention' },
          ],
        });
        break;
      case '/contact-devis':
        applyPageSeo({
          title: 'Contact & Devis Gratuit | Franck Laurot Élagage (77)',
          description:
            'Demandez un devis gratuit auprès de Franck Laurot Élagage à Combs-la-Ville (77380). Téléphone : 07 86 28 65 38 · E-mail : contact@laurot-elagage.fr.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Contact & Devis', route: '/contact-devis' },
          ],
        });
        break;
      case '/mentions-legales':
        applyPageSeo({
          title: 'Mentions légales | Franck Laurot Élagage (77380)',
          description:
            'Mentions légales de LAUROT FRANCK (Entrepreneur individuel, SIREN 498 685 874, SIRET 498 685 874 00048), 31 bis rue Sermonoise, 77380 Combs-la-Ville.',
          route,
          breadcrumbs: [
            { name: 'Accueil', route: '/' },
            { name: 'Mentions légales', route: '/mentions-legales' },
          ],
        });
        break;
      default:
        applyPageSeo({
          title: 'Franck Laurot Élagage | Élagueur en Seine-et-Marne (77)',
          description:
            'Artisan élagueur grimpeur à Combs-la-Ville (77380) et en Seine-et-Marne : élagage raisonné, abattage délicat, taille de haies, dessouchage et débroussaillage. 07 86 28 65 38.',
          route: '/',
          faqs: HOME_FAQS,
        });
        break;
    }
  }, [route]);

  const renderPage = () => {
    const cityPage = getCityByRoute(route);
    if (cityPage) {
      return <CitySeoPageView city={cityPage} onNavigate={navigate} />;
    }

    switch (route) {
      case '/elagage-abattage':
        return <ServicesPage mode="elagage" onNavigate={navigate} />;
      case '/entretien-espaces-verts':
        return <ServicesPage mode="entretien" onNavigate={navigate} />;
      case '/realisations':
        return <ProjectsPage onNavigate={navigate} />;
      case '/zone-intervention':
        return <ServiceAreaPage onNavigate={navigate} />;
      case '/contact-devis':
        return <ContactPage onNavigate={navigate} />;
      case '/mentions-legales':
        return <LegalPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <Header currentRoute={route} onNavigate={navigate} overlay={route === '/'} />
      <main className="flex-1">{renderPage()}</main>
      <CertificationsStrip />
      <Footer onNavigate={navigate} />
      <MobileStickyBar onNavigate={navigate} />
    </div>
  );
}
