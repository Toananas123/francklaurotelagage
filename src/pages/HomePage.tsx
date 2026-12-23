import { useState } from 'react';
import { Phone, ArrowRight, MapPin, ShieldCheck, ZoomIn } from 'lucide-react';
import {
  SITE_INFO,
  IMAGES,
  ELAGAGE_SERVICES,
  ENTRETIEN_SERVICES,
  PROJECTS,
  GALLERY_PHOTOS,
  VERIFIED_COMMITMENTS,
  PROCESS_STEPS,
  HOME_FAQS,
} from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { SafeImage } from '../components/SafeImage';
import { InteractiveZoneMap } from '../components/InteractiveZoneMap';
import { FaqAccordion } from '../components/FaqAccordion';
import { QuoteForm } from '../components/QuoteForm';
import { LightboxModal } from '../components/LightboxModal';

interface HomePageProps {
  onNavigate: (route: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const scrollToDevis = () => {
    const el = document.getElementById('devis-rapide');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* 1. HERO FULL-BLEED */}
      <section className="relative bg-neutral-950 text-white overflow-hidden min-h-[640px] lg:min-h-[720px] flex items-center">
        <SafeImage
          src={IMAGES.heroElagage}
          alt="Artisan élagueur grimpeur Franck Laurot en intervention dans un chêne en Seine-et-Marne"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/62 to-black/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/45"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-32 pb-16 sm:pt-40 sm:pb-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-green-300 tracking-wide mb-4">
              Combs-la-Ville · Savigny-le-Temple · Seine-et-Marne (77)
            </p>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight text-white mb-6">
              Franck Laurot Élagage, votre artisan élagueur en Seine-et-Marne.
            </h1>

            <p className="text-base sm:text-lg text-neutral-100 leading-relaxed max-w-xl mb-9 font-normal">
              Élagage raisonné sur corde, abattage et démontage délicat, taille de haies, dessouchage, débroussaillage et broyage des déchets verts.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToDevis}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-green-700 hover:bg-green-800 active:bg-green-900 text-white font-medium text-base rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
              >
                <span>Demander un devis gratuit</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-base rounded-sm transition-colors tabular-nums whitespace-nowrap shrink-0"
              >
                <Phone className="w-5 h-5 text-green-700" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NOS DEUX PÔLES DE PRESTATIONS */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight leading-tight">
              Élagage, abattage et entretien d’espaces verts
            </h2>
            <p className="text-base text-neutral-600 mt-3 leading-relaxed">
              Soins aux arbres de toutes hauteurs et entretien complet des jardins arborés pour particuliers, syndics et professionnels en Seine-et-Marne (77).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {/* Élagage & Abattage */}
            <article className="flex flex-col border-b border-neutral-200 pb-8 lg:border-b-0 lg:pb-0">
              <div className="aspect-[16/10] overflow-hidden bg-neutral-100 mb-6">
                <SafeImage
                  src={IMAGES.abattage}
                  alt="Artisan élagueur lors d’un démontage par rétention d’un grand pin en Seine-et-Marne"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-neutral-900 mb-3">
                Élagage et abattage
              </h3>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-5">
                De la taille douce d’entretien au démontage par rétention près des habitations, en passant par la sécurisation d’urgence et le rognage des souches.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-neutral-800 border-t border-neutral-200 pt-5 mb-7">
                {ELAGAGE_SERVICES.map((s) => (
                  <li key={s.id} className="py-1 border-b border-neutral-100">
                    {s.title}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('/elagage-abattage')}
                className="self-start inline-flex items-center gap-2 px-6 py-3 bg-green-700 hover:bg-green-800 text-white font-medium text-sm rounded-sm transition-colors"
              >
                <span>Découvrir nos services d’élagage</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>

            {/* Entretien, haies & évacuation */}
            <article className="flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-neutral-100 mb-6">
                <SafeImage
                  src={IMAGES.tailleHaies}
                  alt="Taille propre d’une haie de laurier le long d’une allée en Seine-et-Marne"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-neutral-900 mb-3">
                Haies, débroussaillage et broyage
              </h3>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-5">
                En complément de l’élagage, nous assurons la taille des haies et arbustes, la remise en état de terrains envahis et le broyage ou l’évacuation des déchets verts.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-neutral-800 border-t border-neutral-200 pt-5 mb-7">
                {ENTRETIEN_SERVICES.map((s) => (
                  <li key={s.id} className="py-1 border-b border-neutral-100">
                    {s.title}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('/entretien-espaces-verts')}
                className="self-start inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 hover:bg-green-800 text-white font-medium text-sm rounded-sm transition-colors"
              >
                <span>Voir nos services d’entretien</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 3. BANDEAU D'APPEL VERT */}
      <section className="bg-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl mb-1.5">
              Devis gratuit et échange direct avec Franck Laurot
            </h2>
            <p className="text-green-100 text-sm sm:text-base tabular-nums">
              {SITE_INFO.hoursDetail} · {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
            </p>
          </div>
          <a
            href={SITE_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-base rounded-sm transition-colors tabular-nums whitespace-nowrap shrink-0"
          >
            <Phone className="w-5 h-5 text-green-700" />
            <span>{SITE_INFO.phoneDisplay}</span>
          </a>
        </div>
      </section>

      {/* 4. NOS RÉALISATIONS */}
      <section id="nos-realisations" className="py-16 sm:py-24 bg-neutral-50 border-b border-neutral-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-green-800 mb-2">
                Nos réalisations · Seine-et-Marne (77)
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight">
                Nos interventions sur le terrain
              </h2>
              <p className="text-base text-neutral-600 mt-2">
                Aperçu de chantiers d’élagage raisonné, démontage par rétention, rognage de souches et débroussaillage réalisés dans le 77.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/realisations')}
              className="inline-flex items-center gap-2 text-sm font-medium text-green-800 hover:text-green-900 whitespace-nowrap shrink-0"
            >
              <span>Voir toutes nos réalisations</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 4 chantiers phares */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {PROJECTS.map((project) => (
              <article key={project.id} className="group bg-white border border-neutral-200 rounded-md overflow-hidden flex flex-col">
                <div className="aspect-[4/3] overflow-hidden bg-neutral-200">
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs font-medium text-neutral-500 mb-1.5">
                    <span className="text-green-800 font-semibold">{project.categoryLabel}</span>
                    <span aria-hidden="true"> · </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/elagueur-${project.citySlug}`)}
                      className="hover:text-green-800 hover:underline transition-colors"
                    >
                      {project.city}
                    </button>
                  </p>
                  <h3 className="font-display font-bold text-lg text-neutral-900 leading-snug mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed flex-1">
                    {project.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Galerie photo complète (6 clichés authentiques) */}
          <div className="border-t border-neutral-200 pt-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <h3 className="font-display font-bold text-2xl text-neutral-900">
                  Galerie photo de nos chantiers
                </h3>
                <p className="text-sm text-neutral-600 mt-1">
                  Cliquez sur une photo pour l’agrandir. Élagage, abattage délicat, taille de haies, dessouchage, débroussaillage et broyage.
                </p>
              </div>
              <span className="text-xs font-semibold text-neutral-500 tabular-nums whitespace-nowrap">
                {GALLERY_PHOTOS.length} photos
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {GALLERY_PHOTOS.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group relative aspect-[4/3] overflow-hidden rounded-md bg-neutral-200 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                  <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <p className="text-[10px] font-medium text-green-300 leading-tight">
                      {photo.categoryLabel}
                    </p>
                    <p className="text-xs font-bold text-white leading-snug">
                      {photo.label}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. DÉROULEMENT & ENGAGEMENTS */}
      <section className="py-16 sm:py-24 bg-neutral-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Déroulement */}
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-8">
              Comment se déroule votre chantier
            </h2>
            <ol className="divide-y divide-neutral-800 border-t border-b border-neutral-800">
              {PROCESS_STEPS.map((step) => (
                <li key={step.number} className="py-5 flex gap-5">
                  <span className="font-display font-bold text-xl text-green-400 tabular-nums shrink-0 w-8">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-medium text-base text-white mb-1">{step.title}</h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Informations légales & engagements */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-8">
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
                Repères &amp; engagements
              </h2>
              <p className="text-xs text-neutral-400 font-medium tabular-nums">
                SIRET {SITE_INFO.siret}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {VERIFIED_COMMITMENTS.map((item) => (
                <div
                  key={item.title}
                  className="bg-neutral-900 border border-neutral-800 p-6 flex flex-col justify-between"
                >
                  <div>
                    <ShieldCheck className="w-5 h-5 text-green-400 mb-3" />
                    <h3 className="font-display font-bold text-base text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. ZONE D'INTERVENTION & PAGES LOCALES */}
      <section className="py-16 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight">
              Zone d’intervention en Seine-et-Marne (77)
            </h2>
            <p className="text-base text-neutral-600 mt-3 leading-relaxed">
              Siège légal à Combs-la-Ville et déplacements autour de Savigny-le-Temple, Melun, Pontault-Combault, Fontainebleau, Avon, Torcy, Lagny-sur-Marne, Chelles et Meaux.
            </p>
          </div>

          <InteractiveZoneMap onNavigate={onNavigate} />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-neutral-200">
            {CITIES.map((city) => (
              <a
                key={city.slug}
                href={city.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(city.route);
                }}
                className="group p-5 border-r border-b border-neutral-200 hover:bg-green-50/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-neutral-500 tabular-nums mb-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-green-700 shrink-0" />
                    {city.postalCode} · {city.driveTime}
                  </p>
                  <h3 className="font-display font-bold text-base text-neutral-900 group-hover:text-green-800 transition-colors">
                    Élagueur {city.name}
                  </h3>
                </div>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-green-800">
                  Consulter la page
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="py-16 sm:py-20 bg-neutral-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight mb-8">
            Questions fréquentes
          </h2>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* 8. CONTACT & DEVIS */}
      <section id="devis-rapide" className="py-16 sm:py-24 bg-green-800 text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight mb-5">
              Un arbre à élaguer ou à sécuriser ?
            </h2>
            <p className="text-base text-green-100 leading-relaxed mb-8">
              Contactez directement Franck Laurot Élagage pour convenir d’un diagnostic gratuit à Combs-la-Ville ou dans votre commune de Seine-et-Marne (77).
            </p>

            <div className="space-y-3 border-t border-green-600/60 pt-6">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-3 text-white font-display font-bold text-3xl sm:text-4xl hover:text-green-100 transition-colors tabular-nums"
              >
                <Phone className="w-7 h-7 shrink-0" />
                {SITE_INFO.phoneDisplay}
              </a>
              <p className="text-sm text-green-100 tabular-nums">
                {SITE_INFO.hoursDetail}
              </p>
              <p className="text-sm text-green-100">{SITE_INFO.emergencyNote}</p>
              <p className="text-sm text-green-100">
                {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
              </p>
              <p className="text-sm">
                <a href={SITE_INFO.emailHref} className="text-white underline hover:text-green-100">
                  {SITE_INFO.email}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 text-neutral-900">
            <QuoteForm
              title="Recevoir mon devis gratuit"
              subtitle="Réponse directe de l’élagueur, sans engagement."
            />
          </div>
        </div>
      </section>

      <LightboxModal
        photos={GALLERY_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
