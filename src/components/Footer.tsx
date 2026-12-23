import { Phone, Mail, MapPin, Clock, ArrowRight, TreePine } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { CITIES } from '../data/citiesData';

interface FooterProps {
  onNavigate: (route: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const linkClick = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-neutral-950 text-neutral-300 border-t-4 border-green-700 pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Col 1: Brand & NAP */}
          <div>
            <a
              href="/"
              onClick={(e) => linkClick(e, '/')}
              aria-label={SITE_INFO.brandName}
              className="inline-flex items-center gap-2.5 mb-4"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-green-700 text-white shrink-0">
                <TreePine className="w-6 h-6" />
              </span>
              <span className="font-display font-extrabold text-xl text-white tracking-tight">
                {SITE_INFO.brandName}
              </span>
            </a>
            <p className="text-sm leading-relaxed text-neutral-400 mb-5">
              {SITE_INFO.slogan}
            </p>
            <div className="space-y-2.5 text-sm">
              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center gap-2.5 text-white font-bold text-base hover:text-green-400 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-green-500 shrink-0" />
                {SITE_INFO.phoneDisplay}
              </a>
              <a
                href={SITE_INFO.emailHref}
                className="flex items-center gap-2.5 text-neutral-300 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-green-500 shrink-0" />
                {SITE_INFO.email}
              </a>
              <p className="flex items-start gap-2.5 text-neutral-300">
                <MapPin className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                <span>
                  {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
                </span>
              </p>
              <p className="flex items-start gap-2.5 text-neutral-400">
                <Clock className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                <span className="tabular-nums">
                  {SITE_INFO.hoursDetail}
                  <br />
                  <span className="text-green-400">{SITE_INFO.emergencyNote}</span>
                </span>
              </p>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Nos prestations
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/elagage-abattage" onClick={(e) => linkClick(e, '/elagage-abattage')} className="hover:text-white transition-colors">
                  Élagage raisonné &amp; taille douce
                </a>
              </li>
              <li>
                <a href="/elagage-abattage" onClick={(e) => linkClick(e, '/elagage-abattage')} className="hover:text-white transition-colors">
                  Abattage &amp; démontage délicat
                </a>
              </li>
              <li>
                <a href="/elagage-abattage" onClick={(e) => linkClick(e, '/elagage-abattage')} className="hover:text-white transition-colors">
                  Urgences tempête &amp; mise en sécurité
                </a>
              </li>
              <li>
                <a href="/elagage-abattage" onClick={(e) => linkClick(e, '/elagage-abattage')} className="hover:text-white transition-colors">
                  Dessouchage &amp; rognage de souches
                </a>
              </li>
              <li className="pt-2 border-t border-neutral-800">
                <a href="/entretien-espaces-verts" onClick={(e) => linkClick(e, '/entretien-espaces-verts')} className="hover:text-white transition-colors">
                  Taille de haies, arbustes &amp; fruitiers
                </a>
              </li>
              <li>
                <a href="/entretien-espaces-verts" onClick={(e) => linkClick(e, '/entretien-espaces-verts')} className="hover:text-white transition-colors">
                  Débroussaillage &amp; remise en état
                </a>
              </li>
              <li>
                <a href="/entretien-espaces-verts" onClick={(e) => linkClick(e, '/entretien-espaces-verts')} className="hover:text-white transition-colors">
                  Broyage &amp; évacuation déchets verts
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: SEO Cities Mesh */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Zone d’intervention (77)
            </h3>
            <ul className="grid grid-cols-1 gap-1.5 text-sm">
              {CITIES.map((city) => (
                <li key={city.slug}>
                  <a
                    href={city.route}
                    onClick={(e) => linkClick(e, city.route)}
                    className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-green-400 transition-colors"
                  >
                    <span>Élagueur {city.name}</span>
                    <span className="text-neutral-500 text-xs tabular-nums">({city.postalCode})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Navigation & CTA */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Devis gratuit &amp; contact
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed mb-4">
              Particuliers, syndics et professionnels en Seine-et-Marne (77) : diagnostic et devis détaillé avant tout engagement.
            </p>
            <div className="space-y-2.5">
              <a
                href="/contact-devis"
                onClick={(e) => linkClick(e, '/contact-devis')}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-green-700 hover:bg-green-800 text-white text-sm font-bold rounded transition-colors"
              >
                Demander un devis gratuit
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-neutral-800 hover:bg-neutral-700 text-white text-sm font-semibold rounded transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-green-400" />
                {SITE_INFO.phoneDisplay}
              </a>
            </div>
            <ul className="mt-6 space-y-1.5 text-xs text-neutral-400">
              <li>
                <a href="/realisations" onClick={(e) => linkClick(e, '/realisations')} className="hover:text-white transition-colors">
                  Galerie de réalisations
                </a>
              </li>
              <li>
                <a href="/zone-intervention" onClick={(e) => linkClick(e, '/zone-intervention')} className="hover:text-white transition-colors">
                  Carte de la zone d’intervention
                </a>
              </li>
              <li>
                <a href="/mentions-legales" onClick={(e) => linkClick(e, '/mentions-legales')} className="hover:text-white transition-colors">
                  Mentions légales &amp; confidentialité
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {SITE_INFO.brandName} ({SITE_INFO.legalName}) — SIREN {SITE_INFO.siren} · Combs-la-Ville (77380).
          </p>
          <p>{SITE_INFO.addressNote}</p>
        </div>
      </div>
    </footer>
  );
}
