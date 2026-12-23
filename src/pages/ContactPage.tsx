import { Home as HomeIcon, ChevronRight, Phone, Mail, MapPin, Clock, ShieldCheck, Check } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { QuoteForm } from '../components/QuoteForm';

interface ContactPageProps {
  onNavigate: (route: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <div>
      <section className="bg-neutral-950 text-white border-b-4 border-green-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-white inline-flex items-center gap-1"
            >
              <HomeIcon className="w-3.5 h-3.5" />
              Accueil
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span className="text-green-400 font-semibold">Contact &amp; Devis gratuit</span>
          </nav>

          <h1 className="font-display font-black text-3xl sm:text-5xl tracking-tight mb-4 max-w-3xl">
            Contactez Franck Laurot Élagage
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
            Échangez directement avec votre artisan élagueur basé à Combs-la-Ville (77380) pour l’élagage raisonné, l’abattage délicat, le dessouchage, la taille de haies, le débroussaillage ou le broyage de branches.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-green-800 text-white rounded-lg p-6 sm:p-8">
              <p className="text-xs font-bold text-green-200 mb-2">Contact téléphonique direct</p>
              <h2 className="font-display font-extrabold text-2xl mb-3">
                Besoin d’un devis ou d’une urgence tempête ?
              </h2>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-3 font-display font-black text-3xl sm:text-4xl text-white hover:text-green-100 transition-colors tabular-nums mb-4"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 bg-neutral-950 rounded-md shrink-0">
                  <Phone className="w-5 h-5 text-green-400" />
                </span>
                {SITE_INFO.phoneDisplay}
              </a>
              <p className="text-sm text-green-100 tabular-nums">{SITE_INFO.hoursDetail}</p>
              <p className="text-sm text-white font-semibold mt-1">{SITE_INFO.emergencyNote}</p>
            </div>

            <div className="bg-white border border-neutral-200 rounded-lg p-6 space-y-4">
              <h3 className="font-display font-bold text-lg text-neutral-900">
                Coordonnées officielles
              </h3>

              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-green-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-900">
                    {SITE_INFO.brandName} ({SITE_INFO.legalName})
                  </p>
                  <p className="text-neutral-600">
                    Siège légal : {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
                  </p>
                  <p className="text-xs text-neutral-500 mt-1">
                    {SITE_INFO.addressNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Mail className="w-5 h-5 text-green-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-900">E-mail</p>
                  <a href={SITE_INFO.emailHref} className="text-green-800 hover:underline break-all">
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Clock className="w-5 h-5 text-green-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-900">Horaires d’ouverture</p>
                  <p className="text-neutral-600 tabular-nums">{SITE_INFO.hoursDetail}</p>
                  <p className="text-xs text-green-800 font-medium mt-0.5">{SITE_INFO.emergencyNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <ShieldCheck className="w-5 h-5 text-green-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-900 tabular-nums">
                    SIREN {SITE_INFO.siren} · SIRET {SITE_INFO.siret}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {SITE_INFO.legalForm} · {SITE_INFO.apeLabel}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-100 space-y-2 text-sm text-neutral-700">
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-700 shrink-0" />
                  Devis gratuit et sans engagement
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-700 shrink-0" />
                  Échange direct avec l’élagueur
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-700 shrink-0" />
                  Interventions sur tout le 77 (sur confirmation)
                </p>
              </div>
            </div>

            <div className="bg-white border border-neutral-200 rounded-lg p-6">
              <h3 className="font-display font-bold text-base text-neutral-900 mb-3">
                Communes d’intervention (77)
              </h3>
              <div className="flex flex-wrap gap-2">
                {CITIES.map((city) => (
                  <a
                    key={city.slug}
                    href={city.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(city.route);
                    }}
                    className="px-2.5 py-1 text-xs font-semibold bg-neutral-100 hover:bg-green-50 hover:text-green-800 text-neutral-700 rounded transition-colors"
                  >
                    {city.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Complete Quote Form */}
          <div className="lg:col-span-7">
            <QuoteForm
              title="Formulaire de demande de devis"
              subtitle="Décrivez vos arbres, vos haies ou votre terrain pour un devis gratuit et adapté."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
