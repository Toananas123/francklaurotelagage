import { Phone, Check, ArrowRight, Home as HomeIcon, ChevronRight } from 'lucide-react';
import { ELAGAGE_SERVICES, ENTRETIEN_SERVICES, SITE_INFO, IMAGES } from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion, FaqEntry } from '../components/FaqAccordion';
import { QuoteForm } from '../components/QuoteForm';

interface ServicesPageProps {
  mode: 'elagage' | 'entretien';
  onNavigate: (route: string) => void;
}

const ELAGAGE_FAQS: FaqEntry[] = [
  {
    question: 'Pratiquez-vous l’élagage raisonné sans griffes ?',
    answer:
      'Oui. Pour les arbres à préserver, nous grimpons exclusivement sur cordes sans griffes afin d’éviter toute blessure sur l’écorce et prévenir les maladies fongiques.',
  },
  {
    question: 'Comment procédez-vous pour abattre un arbre proche d’une maison ?',
    answer:
      'Nous réalisons un démontage progressif section par section avec cordes de rétention et poulie de freinage. Chaque branche et bille est contrôlée jusqu’au sol pour protéger toitures, clôtures et terrasses.',
  },
  {
    question: 'Que faites-vous des souches après un abattage ?',
    answer:
      'Nous pouvons rogner la souche mécaniquement jusqu’à 20 à 30 cm sous le niveau du sol avec une rogneuse compacte, prête à être recouverte de terre et réengazonnée.',
  },
  {
    question: 'Intervenez-vous en urgence après une tempête ?',
    answer:
      'Oui, appelez directement le 07 86 28 65 38 pour toute branche fendue, suspendue ou arbre couché menaçant une habitation ou un accès.',
  },
];

const ENTRETIEN_FAQS: FaqEntry[] = [
  {
    question: 'À quelle fréquence faire tailler une haie de laurier ou de thuya ?',
    answer:
      'En général, une à deux tailles par an (fin du printemps et début de l’automne) permettent de conserver une haie dense, équilibrée et conforme aux limites de voisinage.',
  },
  {
    question: 'Que devient le broyat issu du broyage des branches ?',
    answer:
      'Vous pouvez choisir de conserver le broyat (BRF) pour pailler vos massifs et limiter l’arrosage, ou nous confier son évacuation complète vers une plateforme de recyclage végétal.',
  },
  {
    question: 'Intervenez-vous pour débroussailler un terrain très envahi ?',
    answer:
      'Oui, nous remettons en état les jardins en friche, sous-bois, ronces et parcelles arborées avant vente, travaux ou aménagement paysager.',
  },
];

export function ServicesPage({ mode, onNavigate }: ServicesPageProps) {
  const isElagage = mode === 'elagage';
  const services = isElagage ? ELAGAGE_SERVICES : ENTRETIEN_SERVICES;
  const faqs = isElagage ? ELAGAGE_FAQS : ENTRETIEN_FAQS;
  const heroImage = isElagage ? IMAGES.heroElagage : IMAGES.tailleHaies;
  const heroTitle = isElagage
    ? 'Élagage, abattage délicat et dessouchage (77)'
    : 'Taille de haies, débroussaillage et broyage (77)';
  const heroSubtitle = isElagage
    ? 'Élagage raisonné sur corde, démontage par rétention, mise en sécurité après tempête et rognage mécanique de souches en Seine-et-Marne.'
    : 'Entretien régulier ou remise en forme des haies et arbustes, nettoyage de terrains boisés, broyage en paillage BRF et évacuation des déchets verts.';

  return (
    <div>
      {/* Breadcrumb + Hero Banner */}
      <section className="bg-neutral-950 text-white border-b-4 border-green-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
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
              <span className="text-green-400 font-semibold">
                {isElagage ? 'Élagage et abattage' : 'Entretien & haies'}
              </span>
            </nav>

            <h1 className="font-display font-black text-3xl sm:text-5xl leading-[1.08] tracking-tight mb-5">
              {heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl mb-7">
              {heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#devis-page"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-green-700 hover:bg-green-800 text-white font-bold text-sm rounded transition-colors"
              >
                Demander un devis gratuit
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm rounded transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-green-700" />
                {SITE_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-neutral-800">
              <SafeImage src={heroImage} alt={heroTitle} loading="eager" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Anchor Bar */}
      <div className="bg-neutral-100 border-b border-neutral-200 sticky top-20 z-20 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center gap-6 overflow-x-auto py-3">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-xs font-bold text-neutral-700 hover:text-green-800 whitespace-nowrap shrink-0 transition-colors"
            >
              {s.index}. {s.shortTitle}
            </a>
          ))}
        </div>
      </div>

      {/* Detailed Service Chapters */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
          {services.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                id={service.id}
                key={service.id}
                className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-neutral-200 last:border-b-0 last:pb-0"
              >
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] rounded-lg overflow-hidden border border-neutral-200 bg-neutral-100">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="text-sm font-bold text-green-800 mb-2 tabular-nums">
                    Prestation {service.index} · {isElagage ? 'Élagage & abattage' : 'Entretien espaces verts'}
                  </p>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-neutral-900 mb-3">
                    {service.title}
                  </h2>
                  <p className="text-base text-neutral-700 leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-neutral-700">
                        <Check className="w-4 h-4 text-green-700 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="bg-neutral-50 border border-neutral-200 rounded-md p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs sm:text-sm text-neutral-600">
                      <p><strong className="text-neutral-900">Idéal pour :</strong> {service.idealFor}</p>
                      <p className="mt-1"><strong className="text-neutral-900">Durée indicative :</strong> {service.estimatedDelay}</p>
                    </div>
                    <a
                      href="#devis-page"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-green-700 hover:bg-green-800 text-white text-xs sm:text-sm font-bold rounded whitespace-nowrap shrink-0 transition-colors"
                    >
                      Devis gratuit
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Cross-link + Cities */}
      <section className="py-12 bg-neutral-100 border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-display font-extrabold text-2xl text-neutral-900 mb-2">
              {isElagage
                ? 'Découvrez aussi nos prestations d’entretien extérieur'
                : 'Découvrez nos prestations principales d’élagage'}
            </h2>
            <p className="text-sm text-neutral-600 mb-4">
              {SITE_INFO.brandName} vous accompagne avec un interlocuteur unique sur l’ensemble de la Seine-et-Marne (77).
            </p>
            <button
              type="button"
              onClick={() => onNavigate(isElagage ? '/entretien-espaces-verts' : '/elagage-abattage')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-900 hover:bg-green-800 text-white text-sm font-bold rounded transition-colors"
            >
              <span>{isElagage ? 'Haies, débroussaillage & broyage' : 'Élagage & abattage'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-6">
            <p className="text-xs font-bold text-neutral-700 mb-3">
              Communes d’intervention en Seine-et-Marne (77) :
            </p>
            <div className="flex flex-wrap gap-2">
              {CITIES.map((city) => (
                <a
                  key={city.slug}
                  href={city.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(city.route);
                  }}
                  className="px-3 py-1.5 bg-white border border-neutral-300 hover:border-green-700 hover:text-green-800 text-xs font-semibold text-neutral-800 rounded transition-colors"
                >
                  {city.name} ({city.postalCode})
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-extrabold text-3xl text-neutral-900 mb-8">
            Questions fréquentes sur {isElagage ? 'nos travaux d’élagage' : 'l’entretien de vos espaces verts'}
          </h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* Embedded Quote CTA */}
      <section id="devis-page" className="py-16 bg-green-800 text-white scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="font-display font-black text-3xl sm:text-4xl mb-3">
              Obtenez un devis gratuit {isElagage ? 'élagage / abattage' : 'entretien & haies'}
            </h2>
            <p className="text-green-100 text-base">
              Appelez le{' '}
              <a href={SITE_INFO.phoneHref} className="font-bold underline tabular-nums">
                {SITE_INFO.phoneDisplay}
              </a>{' '}
              ou envoyez votre demande ci-dessous.
            </p>
          </div>
          <div className="text-neutral-900">
            <QuoteForm
              defaultService={services[0].title}
              title={`Devis ${isElagage ? 'élagage & abattage' : 'haies, débroussaillage & broyage'}`}
              subtitle="Déplacement sur rendez-vous en Seine-et-Marne (77)."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
