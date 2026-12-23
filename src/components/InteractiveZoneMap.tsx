import { useState } from 'react';
import { MapPin, ArrowRight, Clock } from 'lucide-react';
import { CITIES, CitySeoPage } from '../data/citiesData';

interface InteractiveZoneMapProps {
  onNavigate: (route: string) => void;
  activeCitySlug?: string;
}

export function InteractiveZoneMap({
  onNavigate,
  activeCitySlug = 'combs-la-ville',
}: InteractiveZoneMapProps) {
  const [selectedSlug, setSelectedSlug] = useState(activeCitySlug);
  const selectedCity: CitySeoPage = CITIES.find((c) => c.slug === selectedSlug) || CITIES[0];
  const baseCity = CITIES.find((c) => c.slug === 'combs-la-ville') || CITIES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Interactive SVG Map */}
      <div className="lg:col-span-7 bg-neutral-950 rounded-lg border border-neutral-800 p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between gap-4 mb-3">
          <div>
            <p className="font-display font-bold text-white text-base">
              Secteur Seine-et-Marne (77)
            </p>
            <p className="text-xs text-neutral-400">
              Cliquez sur une commune pour consulter la page locale dédiée
            </p>
          </div>
          <span className="text-xs text-green-400 font-semibold whitespace-nowrap shrink-0 tabular-nums">
            {CITIES.length} communes
          </span>
        </div>

        <div className="relative w-full aspect-[540/400] bg-neutral-900 rounded-md border border-neutral-800 overflow-hidden">
          <svg
            viewBox="0 0 540 400"
            className="w-full h-full"
            role="img"
            aria-label="Carte interactive des communes d’intervention en Seine-et-Marne (77)"
          >
            <defs>
              <pattern id="grid77" width="36" height="36" patternUnits="userSpaceOnUse">
                <path d="M 36 0 L 0 0 0 36" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
              </pattern>
              <radialGradient
                id="combsRadius"
                cx={baseCity.mapPos.x}
                cy={baseCity.mapPos.y}
                r="260"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#16A34A" stopOpacity="0.28" />
                <stop offset="60%" stopColor="#16A34A" stopOpacity="0.09" />
                <stop offset="100%" stopColor="#16A34A" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="540" height="400" fill="url(#grid77)" />

            {/* Stylized Fontainebleau forest patch */}
            <path
              d="M 190 315 Q 250 300 325 320 Q 385 335 395 385 L 180 390 Z"
              fill="#14291E"
              stroke="#1E4630"
              strokeWidth="1"
            />
            <text x="295" y="378" fill="#6EE7B7" fontSize="10" fontWeight="600" opacity="0.65" textAnchor="middle">
              Massif de Fontainebleau
            </text>

            {/* Stylized Sénart forest patch */}
            <path
              d="M 40 205 Q 95 190 135 220 Q 130 250 70 255 Z"
              fill="#14291E"
              stroke="#1E4630"
              strokeWidth="1"
            />
            <text x="86" y="233" fill="#6EE7B7" fontSize="9" fontWeight="600" opacity="0.65" textAnchor="middle">
              Sénart
            </text>

            {/* Marne river curve (North 77) */}
            <path
              d="M 60 88 Q 160 105 245 112 Q 335 122 455 68 L 520 55"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.28"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <text x="485" y="50" fill="#7DD3FC" fontSize="9.5" fontWeight="600" opacity="0.65">
              La Marne
            </text>

            {/* Seine river curve (South 77) */}
            <path
              d="M 110 305 Q 190 290 260 278 Q 350 275 430 310 L 520 355"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.28"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <text x="470" y="325" fill="#7DD3FC" fontSize="9.5" fontWeight="600" opacity="0.65">
              La Seine
            </text>

            {/* Coverage glow centered on Combs-la-Ville */}
            <circle cx={baseCity.mapPos.x} cy={baseCity.mapPos.y} r="250" fill="url(#combsRadius)" />
            <circle
              cx={baseCity.mapPos.x}
              cy={baseCity.mapPos.y}
              r="115"
              fill="none"
              stroke="#22C55E"
              strokeOpacity="0.28"
              strokeDasharray="4 4"
              strokeWidth="1.2"
            />
            <circle
              cx={baseCity.mapPos.x}
              cy={baseCity.mapPos.y}
              r="210"
              fill="none"
              stroke="#22C55E"
              strokeOpacity="0.16"
              strokeDasharray="4 6"
              strokeWidth="1"
            />

            {/* Connection lines from Combs-la-Ville */}
            {CITIES.filter((c) => c.slug !== 'combs-la-ville').map((city) => (
              <line
                key={`line-${city.slug}`}
                x1={baseCity.mapPos.x}
                y1={baseCity.mapPos.y}
                x2={city.mapPos.x}
                y2={city.mapPos.y}
                stroke={selectedSlug === city.slug ? '#22C55E' : '#64748B'}
                strokeOpacity={selectedSlug === city.slug ? 0.9 : 0.28}
                strokeWidth={selectedSlug === city.slug ? 2 : 1}
              />
            ))}

            {/* City markers */}
            {CITIES.map((city) => {
              const isSelected = selectedSlug === city.slug;
              const isBase = city.slug === 'combs-la-ville';
              const labelOffsetY =
                city.slug === 'savigny-le-temple' || city.slug === 'fontainebleau'
                  ? 22
                  : city.slug === 'avon'
                  ? -16
                  : -15;
              const boxWidth = Math.max(62, city.name.length * 6.3 + 16);

              return (
                <g
                  key={city.slug}
                  transform={`translate(${city.mapPos.x}, ${city.mapPos.y})`}
                  onClick={() => setSelectedSlug(city.slug)}
                  className="cursor-pointer focus:outline-none"
                  role="button"
                  tabIndex={0}
                  aria-label={`Sélectionner ${city.name} (${city.postalCode})`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedSlug(city.slug);
                    }
                  }}
                >
                  {isSelected && (
                    <circle r={isBase ? 18 : 14} fill="#16A34A" fillOpacity="0.28" />
                  )}
                  <circle
                    r={isBase ? 8.5 : isSelected ? 7.5 : 6}
                    fill={isSelected ? '#16A34A' : isBase ? '#22C55E' : '#F8FAFC'}
                    stroke={isSelected ? '#FFFFFF' : '#0F172A'}
                    strokeWidth={isSelected ? 2.5 : 2}
                  />
                  <rect
                    x={-boxWidth / 2}
                    y={labelOffsetY - 11}
                    width={boxWidth}
                    height={18}
                    rx="3"
                    fill={isSelected ? '#166534' : '#0F172A'}
                    fillOpacity={isSelected ? 1 : 0.88}
                    stroke={isSelected ? '#86EFAC' : '#334155'}
                    strokeWidth="0.75"
                  />
                  <text
                    y={labelOffsetY + 1.5}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize={isSelected ? '9.5' : '8.8'}
                    fontWeight={isSelected || isBase ? '700' : '600'}
                  >
                    {city.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
          <span>Siège légal : Combs-la-Ville (77380)</span>
          <span>Déplacements sur confirmation téléphonique · 77</span>
        </div>
      </div>

      {/* Selected City Panel */}
      <div className="lg:col-span-5 bg-white border border-neutral-200 rounded-lg p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-green-800 mb-2">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>
              {selectedCity.department} · {selectedCity.postalCode}
            </span>
          </div>

          <h3 className="font-display font-extrabold text-2xl text-neutral-900 mb-2">
            Élagueur à {selectedCity.name}
          </h3>

          <p className="text-xs font-medium text-neutral-500 flex items-center gap-2 mb-4 tabular-nums">
            <Clock className="w-3.5 h-3.5 text-neutral-400" />
            <span>{selectedCity.distanceFromBase}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedCity.driveTime}</span>
          </p>

          <p className="text-sm text-neutral-600 leading-relaxed mb-5">
            {selectedCity.heroIntro}
          </p>

          <div className="border-t border-neutral-200 pt-4 mb-5">
            <p className="text-xs font-semibold text-neutral-900 mb-2.5">
              Quartiers fréquemment desservis :
            </p>
            <p className="text-sm text-neutral-600 leading-relaxed">
              {selectedCity.neighborhoods.join(' · ')}
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate(selectedCity.route)}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-green-700 hover:bg-green-800 text-white font-bold text-sm rounded transition-colors"
          >
            <span>Voir la page {selectedCity.name}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="flex flex-wrap gap-x-3 gap-y-1.5 pt-2 border-t border-neutral-100">
            {CITIES.map((city) => (
              <button
                key={city.slug}
                type="button"
                onClick={() => setSelectedSlug(city.slug)}
                className={`text-xs font-semibold transition-colors ${
                  selectedSlug === city.slug
                    ? 'text-green-800 underline underline-offset-4'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                {city.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
