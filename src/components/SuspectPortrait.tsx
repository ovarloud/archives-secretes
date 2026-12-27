import type { PortraitStyle, SuspectMark } from '../types/game';

interface SuspectPortraitProps {
  name: string;
  codename?: string;
  portrait: PortraitStyle;
  mark?: SuspectMark;
  contradictionBroken?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function SuspectPortrait({
  name,
  codename,
  portrait,
  mark = 'unknown',
  contradictionBroken = false,
  size = 'md',
}: SuspectPortraitProps) {
  const { skin, hair, hairStyle, outfit, outfitAccent, bgTint, accessory, expression } =
    portrait;

  const sizeClasses =
    size === 'sm'
      ? 'w-14 h-16'
      : size === 'lg'
        ? 'w-28 h-32'
        : 'w-full aspect-[4/4.4]';

  return (
    <div
      className={`polaroid-frame rounded-[3px] select-none transition-opacity duration-200 ${
        mark === 'cleared' ? 'opacity-65' : 'opacity-100'
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-[2px] ${sizeClasses}`}
        style={{ backgroundColor: bgTint }}
      >
        <svg
          viewBox="0 0 120 132"
          className="w-full h-full block"
          role="img"
          aria-label={`Portrait de ${name}`}
        >
          {/* Subtle moody studio vignette */}
          <defs>
            <radialGradient id={`v-${name.replace(/\W/g, '')}`} cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="rgba(255,240,210,0.16)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.48)" />
            </radialGradient>
          </defs>
          <rect width="120" height="132" fill={`url(#v-${name.replace(/\W/g, '')})`} />

          {/* Back hair layer */}
          {hairStyle === 'wavy' && (
            <path
              d="M27 56 C22 76, 24 96, 34 104 L86 104 C96 96, 98 76, 93 56 C93 29, 78 20, 60 20 C42 20, 27 29, 27 56 Z"
              fill={hair}
            />
          )}
          {hairStyle === 'bob' && (
            <path
              d="M28 54 C25 72, 28 86, 38 90 L82 90 C92 86, 95 72, 92 54 C92 28, 77 20, 60 20 C43 20, 28 28, 28 54 Z"
              fill={hair}
            />
          )}
          {hairStyle === 'braid' && (
            <>
              <path
                d="M31 54 C31 28, 44 20, 60 20 C76 20, 89 28, 89 54 L84 74 L36 74 Z"
                fill={hair}
              />
              <path
                d="M81 66 C88 78, 86 96, 82 114"
                stroke={hair}
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="82" cy="114" r="4" fill={outfitAccent} />
            </>
          )}
          {hairStyle === 'ponytail' && (
            <path
              d="M80 42 C96 46, 98 68, 90 88 C84 76, 84 62, 76 54 Z"
              fill={hair}
            />
          )}
          {hairStyle === 'bun' && (
            <circle cx="60" cy="16" r="13" fill={hair} />
          )}

          {/* Shoulders / Coat */}
          <path
            d="M14 134 C16 102, 34 90, 60 90 C86 90, 104 102, 106 134 Z"
            fill={outfit}
          />
          {/* Lapels / Accent */}
          <path
            d="M44 91 L60 118 L76 91 L68 90 L60 105 L52 90 Z"
            fill="rgba(244,236,216,0.9)"
          />
          <path
            d="M41 93 L54 128 L46 128 L33 98 Z"
            fill="rgba(0,0,0,0.22)"
          />
          <path
            d="M79 93 L66 128 L74 128 L87 98 Z"
            fill="rgba(0,0,0,0.22)"
          />
          <path d="M57 104 L63 104 L61.5 128 L58.5 128 Z" fill={outfitAccent} />

          {/* Scarf / Collar accessories */}
          {accessory === 'scarf' && (
            <path
              d="M36 90 C44 100, 76 100, 84 90 L86 102 C74 111, 46 111, 34 102 Z"
              fill={outfitAccent}
              opacity="0.92"
            />
          )}
          {accessory === 'collar' && (
            <path
              d="M34 86 L46 98 L40 106 L28 94 Z M86 86 L74 98 L80 106 L92 94 Z"
              fill={outfitAccent}
              opacity="0.85"
            />
          )}
          {accessory === 'badge' && (
            <rect
              x="71"
              y="108"
              width="15"
              height="10"
              rx="2"
              fill="#F4ECD8"
              stroke={outfitAccent}
              strokeWidth="1.5"
            />
          )}

          {/* Neck */}
          <rect x="50" y="75" width="20" height="20" rx="6" fill={skin} />
          <path d="M50 75 Q60 85 70 75 L70 83 Q60 90 50 83 Z" fill="rgba(0,0,0,0.16)" />

          {/* Ears */}
          <ellipse cx="34" cy="59" rx="5" ry="8" fill={skin} />
          <ellipse cx="86" cy="59" rx="5" ry="8" fill={skin} />
          {accessory === 'earring' && (
            <>
              <circle cx="33" cy="68" r="2.8" fill={outfitAccent} />
              <circle cx="87" cy="68" r="2.8" fill={outfitAccent} />
            </>
          )}

          {/* Head */}
          <ellipse cx="60" cy="56" rx="25" ry="29" fill={skin} />

          {/* Front hair */}
          {hairStyle === 'swept' && (
            <path
              d="M33 56 C32 30, 44 20, 60 20 C76 20, 88 30, 87 56 C83 41, 70 36, 52 40 C42 42, 36 47, 33 56 Z"
              fill={hair}
            />
          )}
          {hairStyle === 'short' && (
            <path
              d="M33 55 C32 30, 44 21, 60 21 C76 21, 88 30, 87 55 C81 42, 70 37, 60 38 C50 37, 39 42, 33 55 Z"
              fill={hair}
            />
          )}
          {hairStyle === 'curly' && (
            <path
              d="M31 56 C27 36, 36 22, 50 20 C58 15, 73 16, 79 22 C91 26, 94 42, 88 56 C82 43, 71 38, 60 39 C49 38, 37 43, 31 56 Z"
              fill={hair}
            />
          )}
          {(hairStyle === 'bob' ||
            hairStyle === 'wavy' ||
            hairStyle === 'bun' ||
            hairStyle === 'ponytail' ||
            hairStyle === 'braid') && (
            <path
              d="M32 54 C32 28, 44 20, 60 20 C76 20, 88 28, 88 54 C82 41, 71 37, 57 42 C45 38, 37 43, 32 54 Z"
              fill={hair}
            />
          )}

          {/* Hat accessory */}
          {accessory === 'hat' && (
            <>
              <ellipse cx="60" cy="36" rx="34" ry="7" fill="#3A3123" />
              <path d="M40 35 L45 16 Q60 12 75 16 L80 35 Z" fill="#4B3E2B" />
              <rect x="42" y="30" width="36" height="4" fill={outfitAccent} />
            </>
          )}

          {/* Eyes */}
          <ellipse cx="50" cy="56" rx="2.6" ry="3" fill="#1F1914" />
          <ellipse cx="70" cy="56" rx="2.6" ry="3" fill="#1F1914" />
          <circle cx="51" cy="55" r="0.9" fill="#FFFFFF" opacity="0.8" />
          <circle cx="71" cy="55" r="0.9" fill="#FFFFFF" opacity="0.8" />

          {/* Eyebrows */}
          {expression === 'tense' ? (
            <>
              <path d="M44 49 L55 51" stroke={hair} strokeWidth="2.3" strokeLinecap="round" />
              <path d="M76 49 L65 51" stroke={hair} strokeWidth="2.3" strokeLinecap="round" />
            </>
          ) : expression === 'smirk' ? (
            <>
              <path d="M44 50 Q50 48 55 50" stroke={hair} strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M65 48 Q71 45 76 49" stroke={hair} strokeWidth="2" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="M44 49.5 Q50 47.5 55 49.5" stroke={hair} strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M65 49.5 Q70 47.5 76 49.5" stroke={hair} strokeWidth="2" fill="none" strokeLinecap="round" />
            </>
          )}

          {/* Nose */}
          <path
            d="M60 56 L58 64 L62 65"
            stroke="rgba(70,40,25,0.38)"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Mouth */}
          {expression === 'smirk' ? (
            <path d="M53 72 Q61 74 68 69.5" stroke="#5E352B" strokeWidth="2" fill="none" strokeLinecap="round" />
          ) : expression === 'tense' ? (
            <path d="M53 73 Q60 70.5 67 73" stroke="#5E352B" strokeWidth="2" fill="none" strokeLinecap="round" />
          ) : (
            <path d="M54 71.5 Q60 74.5 66 71.5" stroke="#5E352B" strokeWidth="2" fill="none" strokeLinecap="round" />
          )}

          {/* Glasses / Monocle */}
          {accessory === 'glasses' && (
            <g stroke="#C8A96B" strokeWidth="1.9" fill="rgba(255,255,255,0.12)">
              <circle cx="50" cy="56" r="8" />
              <circle cx="70" cy="56" r="8" />
              <line x1="58" y1="56" x2="62" y2="56" />
              <line x1="35" y1="54" x2="42" y2="55" />
              <line x1="78" y1="55" x2="85" y2="54" />
            </g>
          )}
          {accessory === 'monocle' && (
            <g>
              <circle
                cx="70"
                cy="56"
                r="8.5"
                stroke="#D4AF5A"
                strokeWidth="2.1"
                fill="rgba(255,255,255,0.14)"
              />
              <path
                d="M78 60 Q82 76 77 95"
                stroke="#D4AF5A"
                strokeWidth="1.1"
                fill="none"
                strokeDasharray="2 1.5"
              />
            </g>
          )}

          {/* Headset */}
          {accessory === 'headset' && (
            <g>
              <path
                d="M32 54 C30 22, 90 22, 88 54"
                stroke="#2D3136"
                strokeWidth="3.5"
                fill="none"
              />
              <rect x="27" y="48" width="9" height="17" rx="4" fill="#2D3136" />
              <rect x="84" y="48" width="9" height="17" rx="4" fill="#2D3136" />
              <rect x="29" y="51" width="3" height="11" rx="1.5" fill={outfitAccent} />
              <path d="M32 62 Q40 72 52 72" stroke="#2D3136" strokeWidth="1.8" fill="none" />
            </g>
          )}

          {/* Subtle archival halftone scanlines for print realism */}
          <rect width="120" height="132" fill="rgba(20,14,10,0.06)" />
        </svg>

        {/* Live Stamp Overlay */}
        {contradictionBroken && (
          <div className="absolute inset-x-1 bottom-2 flex justify-center pointer-events-none">
            <span className="rubber-stamp stamp-in text-[9px] bg-[#f4ecd8]/92 text-[#a62639]">
              ALIBI BRISÉ
            </span>
          </div>
        )}
        {!contradictionBroken && mark === 'cleared' && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-[#12100e]/25">
            <span className="rubber-stamp text-[10px] bg-[#f4ecd8]/92 text-[#2e6f4e]">
              INNOCENTÉ
            </span>
          </div>
        )}
        {!contradictionBroken && mark === 'prime' && (
          <div className="absolute top-1.5 right-1.5 pointer-events-none">
            <span className="rubber-stamp text-[8px] bg-[#f4ecd8]/95 text-[#a62639]">
              PRINCIPAL
            </span>
          </div>
        )}
      </div>

      {/* Polaroid caption */}
      {size !== 'sm' && (
        <div className="mt-1.5 px-0.5 text-center leading-tight">
          <div
            className="text-[11px] font-semibold truncate"
            style={{ color: '#1c1814', fontFamily: 'var(--font-mono)' }}
          >
            {codename ?? name.split(' ').slice(-1)[0]}
          </div>
        </div>
      )}
    </div>
  );
}
