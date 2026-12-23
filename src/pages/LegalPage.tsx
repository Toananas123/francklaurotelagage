import { Home as HomeIcon, ChevronRight } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

interface LegalPageProps {
  onNavigate: (route: string) => void;
}

export function LegalPage({ onNavigate }: LegalPageProps) {
  return (
    <div>
      <section className="bg-neutral-950 text-white border-b-4 border-green-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
            <span className="text-green-400 font-semibold">Mentions légales</span>
          </nav>
          <h1 className="font-display font-black text-3xl sm:text-4xl tracking-tight">
            Mentions légales &amp; confidentialité
          </h1>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-neutral-700 leading-relaxed">
          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              1. Identification de l’entreprise
            </h2>
            <p className="space-y-1">
              <strong>Nom commercial :</strong> {SITE_INFO.brandName}<br />
              <strong>Nom / entrepreneur individuel :</strong> {SITE_INFO.legalName} ({SITE_INFO.legalForm})<br />
              <strong>SIREN :</strong> <span className="tabular-nums">{SITE_INFO.siren}</span><br />
              <strong>SIRET du siège actuel :</strong> <span className="tabular-nums">{SITE_INFO.siret}</span><br />
              <strong>Activité :</strong> {SITE_INFO.apeLabel} ({SITE_INFO.apeCode})<br />
              <strong>Début d’activité RNE :</strong> <span className="tabular-nums">{SITE_INFO.rneStartDate}</span> (première création historique : <span className="tabular-nums">{SITE_INFO.firstCreationDate}</span>)<br />
              <strong>Adresse légale actuelle :</strong> {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}, France.<br />
              <strong>Ancien établissement :</strong> {SITE_INFO.formerAddress}.<br />
              <strong>Téléphone :</strong>{' '}
              <a href={SITE_INFO.phoneHref} className="text-green-800 font-semibold tabular-nums">
                {SITE_INFO.phoneDisplay}
              </a>
              <br />
              <strong>E-mail :</strong>{' '}
              <a href={SITE_INFO.emailHref} className="text-green-800 font-semibold">
                {SITE_INFO.email}
              </a>
              <br />
              <strong>Horaires :</strong> {SITE_INFO.hoursDetail} ({SITE_INFO.emergencyNote}).
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              2. Gestion des demandes de devis et données personnelles
            </h2>
            <p>
              Les informations saisies dans le formulaire de devis (nom, numéro de téléphone, e-mail facultatif, commune et description du projet) sont utilisées uniquement pour recontacter le demandeur et établir une proposition commerciale. Elles ne sont ni revendues ni cédées à des tiers.
            </p>
            <p className="mt-2">
              Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d’un droit d’accès, de rectification et de suppression de vos données personnelles en nous contactant par téléphone au{' '}
              <span className="tabular-nums font-semibold">{SITE_INFO.phoneDisplay}</span> ou par e-mail à{' '}
              <a href={SITE_INFO.emailHref} className="text-green-800 font-semibold">
                {SITE_INFO.email}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              3. Propriété intellectuelle
            </h2>
            <p>
              L’ensemble des contenus rédactionnels, structures et éléments visuels présents sur ce site sont réservés à l’usage exclusif de {SITE_INFO.brandName} ({SITE_INFO.legalName}).
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-2">
              4. Assurance et périmètre d’intervention
            </h2>
            <p>
              Les attestations d’assurance responsabilité civile professionnelle en vigueur et la confirmation des déplacements sur chaque commune de Seine-et-Marne (77) sont communiquées directement sur demande lors de l’établissement du devis.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
