import { useState } from 'react';
import { useLanguage } from '@/src/contexts/LanguageContext';

interface NazarBattuCharmProps {
  compact?: boolean;
}

/**
 * Lightweight Traditional Indian Nazar Battu (Nimbu, 7 Hari Mirchi & Kala Koyala)
 * hung on a sacred Kalava thread. Uses crisp tap tilt without continuous animation overhead.
 */
export function NazarBattuCharm({ compact = false }: NazarBattuCharmProps) {
  const { language } = useLanguage();
  const [tilted, setTilted] = useState(false);

  return (
    <div className="flex flex-col items-center select-none">
      <button
        type="button"
        onClick={() => setTilted((prev) => !prev)}
        title={
          language === 'hi'
            ? 'दुकान व घर की नज़र रक्षा — स्पर्श कर देखें'
            : 'Shop & Home Nazar Raksha — Tap to gently swing'
        }
        aria-label={
          language === 'hi'
            ? 'नींबू मिर्च कोयला नज़र बट्टू'
            : 'Lemon Chilli Charcoal Nazar Protection Charm'
        }
        className="group relative flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9A6E1C] rounded-lg p-1"
      >
        {/* Top Sacred Brass Pin */}
        <span
          aria-hidden="true"
          className="h-3 w-3 rounded-full bg-[#C89535] border border-[#241937]/30 shadow-sm z-10"
        />

        <div
          style={{
            transformOrigin: '50% 0%',
            transform: tilted ? 'rotate(4deg)' : 'rotate(0deg)',
          }}
          className="-mt-1 transition-transform duration-300 group-hover:rotate-3"
        >
          <svg
            viewBox="0 0 120 290"
            className={compact ? 'w-20 h-48 sm:w-24 sm:h-56' : 'w-28 h-64 sm:w-32 sm:h-72'}
            role="img"
            aria-label={
              language === 'hi'
                ? 'नींबू, हरी मिर्च और काले कोयले का नज़र बट्टू'
                : 'Lemon, green chillies, and black charcoal Nazar Battu'
            }
          >
            <defs>
              <radialGradient id="lemonGrad" cx="38%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FFF69B" />
                <stop offset="55%" stopColor="#F4C430" />
                <stop offset="100%" stopColor="#B8860B" />
              </radialGradient>
              <linearGradient id="chilliLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#58D663" />
                <stop offset="65%" stopColor="#1E8E3E" />
                <stop offset="100%" stopColor="#0D5521" />
              </linearGradient>
              <linearGradient id="chilliRight" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6CE276" />
                <stop offset="65%" stopColor="#1F9440" />
                <stop offset="100%" stopColor="#0F5A24" />
              </linearGradient>
              <radialGradient id="charcoalGrad" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#4A4E5A" />
                <stop offset="55%" stopColor="#1C1E26" />
                <stop offset="100%" stopColor="#08090D" />
              </radialGradient>
            </defs>

            <line x1="60" y1="2" x2="60" y2="255" stroke="#D9383A" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="60" y1="2" x2="60" y2="255" stroke="#C89535" strokeWidth="1.1" strokeDasharray="4 4" />

            <path d="M60 36 C44 38, 30 50, 22 72 C34 62, 47 52, 60 46 Z" fill="url(#chilliLeft)" stroke="#0B421A" strokeWidth="0.9" />
            <path d="M60 48 C76 50, 90 62, 98 84 C86 74, 73 64, 60 58 Z" fill="url(#chilliRight)" stroke="#0B421A" strokeWidth="0.9" />
            <path d="M60 66 C44 68, 31 80, 24 100 C36 90, 48 80, 60 75 Z" fill="url(#chilliLeft)" stroke="#0B421A" strokeWidth="0.9" />

            <ellipse cx="60" cy="112" rx="23" ry="26" fill="url(#lemonGrad)" stroke="#9A7209" strokeWidth="1.2" />
            <ellipse cx="52" cy="102" rx="6" ry="8" fill="#FFFFFF" fillOpacity="0.32" />
            <circle cx="60" cy="137" r="2.2" fill="#9A7209" />

            <path d="M60 144 C76 146, 90 158, 97 178 C85 168, 72 158, 60 152 Z" fill="url(#chilliRight)" stroke="#0B421A" strokeWidth="0.9" />
            <path d="M60 158 C43 160, 30 172, 23 192 C35 182, 48 172, 60 167 Z" fill="url(#chilliLeft)" stroke="#0B421A" strokeWidth="0.9" />
            <path d="M60 174 C75 176, 88 188, 95 208 C83 198, 71 188, 60 183 Z" fill="url(#chilliRight)" stroke="#0B421A" strokeWidth="0.9" />
            <path d="M60 188 C45 190, 33 201, 27 220 C38 210, 49 201, 60 196 Z" fill="url(#chilliLeft)" stroke="#0B421A" strokeWidth="0.9" />

            <polygon points="46,225 63,219 76,228 73,245 56,251 44,241" fill="url(#charcoalGrad)" stroke="#6B7280" strokeOpacity="0.45" strokeWidth="1" />
            <path d="M52 228 L64 234 L59 244" stroke="#9CA3AF" strokeOpacity="0.28" strokeWidth="1" fill="none" />

            <circle cx="60" cy="256" r="3.5" fill="#D9383A" stroke="#C89535" strokeWidth="1" />
            <line x1="60" y1="260" x2="54" y2="279" stroke="#D9383A" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="60" y1="260" x2="60" y2="282" stroke="#C89535" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="60" y1="260" x2="66" y2="279" stroke="#D9383A" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
      </button>

      {!compact && (
        <p className="mt-1 text-center text-[11px] text-[#9A6E1C] font-medium">
          {language === 'hi'
            ? 'नींबू · ७ हरी मिर्च · काला कोयला रक्षा सूत्र'
            : 'Nimbu · 7 Mirchi · Kala Koyala Charm'}
        </p>
      )}
    </div>
  );
}
