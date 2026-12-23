import { TreePine, ShieldCheck, PhoneCall } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

export function CertificationsStrip() {
  return (
    <section
      aria-label="Engagements et garanties"
      className="bg-white border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-9">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-200">
          {/* 1. Artisan élagueur */}
          <div className="flex items-center justify-center md:justify-start gap-4 py-5 md:py-2 md:pr-8">
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-md bg-green-50 text-green-800 border border-green-200 shrink-0">
              <TreePine className="w-7 h-7" strokeWidth={1.75} />
            </span>
            <div>
              <p className="font-bold text-lg sm:text-xl text-neutral-900 leading-snug">
                Élagueur grimpeur
              </p>
              <p className="text-sm text-neutral-600 mt-0.5 tabular-nums">
                SIREN {SITE_INFO.siren} · Combs-la-Ville
              </p>
            </div>
          </div>

          {/* 2. Travail sécurisé & assuré */}
          <div className="flex items-center justify-center gap-4 py-5 md:py-2 md:px-8">
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-md bg-neutral-100 text-neutral-900 border border-neutral-200 shrink-0">
              <ShieldCheck className="w-7 h-7" strokeWidth={1.75} />
            </span>
            <div>
              <p className="font-bold text-lg sm:text-xl text-neutral-900 leading-snug">
                Élagage raisonné
              </p>
              <p className="text-sm text-neutral-600 mt-0.5">
                Travail sur corde &amp; sécurisé
              </p>
            </div>
          </div>

          {/* 3. Urgence tempête 7j/7 */}
          <div className="flex items-center justify-center md:justify-end gap-4 py-5 md:py-2 md:pl-8">
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-md bg-green-700 text-white shrink-0">
              <PhoneCall className="w-7 h-7" strokeWidth={1.75} />
            </span>
            <div>
              <p className="font-bold text-lg sm:text-xl text-neutral-900 leading-snug">
                Urgence tempête
              </p>
              <p className="text-sm text-neutral-600 mt-0.5 tabular-nums">
                7 j/7 sur appel téléphonique
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
