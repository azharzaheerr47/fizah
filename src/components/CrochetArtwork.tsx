import type { CrochetMotif } from '../types/shop';

interface CrochetArtworkProps {
  motif: CrochetMotif;
  colorHex?: string;
  accentHex?: string;
  label?: string;
  className?: string;
}

/**
 * Renders a bespoke, artisan yarn-stitch vector studio card for each crochet
 * silhouette, dynamically tinted with the selected yarn color swatch.
 */
export function CrochetArtwork({
  motif,
  colorHex = '#DFB6C6',
  accentHex = '#C6B4DF',
  label,
  className = '',
}: CrochetArtworkProps) {
  const main = colorHex;
  const accent = accentHex || '#E8D8DF';
  const cream = '#F7F1EB';
  const sage = '#97AD8E';
  const stroke = '#6E5A64';

  const renderShape = () => {
    switch (motif) {
      case 'daisy-tote':
      case 'granny-bag':
        return (
          <g>
            {/* Straps */}
            <path d="M135 95 C135 45, 265 45, 265 95" fill="none" stroke={cream} strokeWidth="14" strokeLinecap="round" />
            <path d="M135 95 C135 45, 265 45, 265 95" fill="none" stroke={stroke} strokeOpacity="0.22" strokeWidth="14" strokeDasharray="3 4" strokeLinecap="round" />
            {/* Body */}
            <rect x="98" y="95" width="204" height="156" rx="14" fill={cream} stroke={stroke} strokeOpacity="0.25" strokeWidth="2" />
            {/* 3x2 Granny Squares */}
            {[0, 1, 2].map((col) =>
              [0, 1].map((row) => {
                const x = 112 + col * 60;
                const y = 112 + row * 62;
                return (
                  <g key={`${col}-${row}`}>
                    <rect x={x} y={y} width="54" height="54" rx="5" fill={main} fillOpacity="0.45" stroke={stroke} strokeOpacity="0.2" strokeDasharray="3 3" />
                    <circle cx={x + 27} cy={y + 27} r="16" fill={cream} />
                    <circle cx={x + 27} cy={y + 27} r="7" fill={accent} />
                  </g>
                );
              })
            )}
          </g>
        );

      case 'shoulder-bag':
      case 'coquette-bag':
        return (
          <g>
            <path d="M122 125 C125 56, 275 56, 278 125" fill="none" stroke={main} strokeWidth="12" strokeLinecap="round" />
            <path d="M98 125 Q200 142 302 125 L288 228 Q200 248 112 228 Z" fill={main} stroke={stroke} strokeOpacity="0.25" strokeWidth="2" />
            <path d="M110 155 Q200 172 290 155" fill="none" stroke={cream} strokeWidth="2.5" strokeDasharray="4 4" />
            <path d="M114 185 Q200 202 286 185" fill="none" stroke={cream} strokeWidth="2.5" strokeDasharray="4 4" />
            {/* Coquette bow or pearl clasp */}
            <circle cx="200" cy="144" r="6" fill={cream} stroke={stroke} strokeOpacity="0.3" />
            {motif === 'coquette-bag' && (
              <g transform="translate(200 148)">
                <path d="M0 0 C-18 -14, -26 6, -4 6 Z" fill={accent} />
                <path d="M0 0 C18 -14, 26 6, 4 6 Z" fill={accent} />
                <path d="M-3 4 L-12 26 M3 4 L12 26" stroke={accent} strokeWidth="4" strokeLinecap="round" />
              </g>
            )}
          </g>
        );

      case 'clutch-bag':
        return (
          <g>
            <circle cx="192" cy="96" r="8" fill={cream} stroke={stroke} strokeOpacity="0.25" />
            <circle cx="208" cy="96" r="8" fill={cream} stroke={stroke} strokeOpacity="0.25" />
            <rect x="92" y="106" width="216" height="128" rx="22" fill={main} stroke={stroke} strokeOpacity="0.25" strokeWidth="2" />
            {[0, 1, 2, 3].map((row) => (
              <path
                key={row}
                d={`M108 ${132 + row * 24} Q130 ${144 + row * 24} 154 ${132 + row * 24} T200 ${132 + row * 24} T246 ${132 + row * 24} T292 ${132 + row * 24}`}
                fill="none"
                stroke={cream}
                strokeOpacity="0.7"
                strokeWidth="2.5"
              />
            ))}
          </g>
        );

      case 'market-bag':
        return (
          <g>
            <path d="M145 96 C145 48, 255 48, 255 96" fill="none" stroke={main} strokeWidth="10" strokeLinecap="round" />
            <path d="M115 96 L285 96 L265 245 Q200 260 135 245 Z" fill={main} fillOpacity="0.4" stroke={stroke} strokeOpacity="0.25" strokeWidth="2" />
            <path d="M125 112 L255 235 M155 100 L270 210 M275 112 L145 235 M245 100 L130 210" stroke={main} strokeWidth="2" strokeOpacity="0.65" />
            <circle cx="200" cy="172" r="20" fill={accent} />
            <circle cx="200" cy="172" r="7" fill={cream} />
          </g>
        );

      case 'heart-bag':
        return (
          <g>
            <path d="M140 120 C120 45, 280 45, 260 120" fill="none" stroke={main} strokeWidth="6" strokeDasharray="4 4" />
            <path
              d="M200 245 C140 205, 102 162, 102 124 C102 96, 126 78, 152 78 C174 78, 190 92, 200 108 C210 92, 226 78, 248 78 C274 78, 298 96, 298 124 C298 162, 260 205, 200 245 Z"
              fill={main}
              stroke={cream}
              strokeWidth="5"
              strokeDasharray="6 4"
            />
            <circle cx="170" cy="135" r="7" fill={accent} fillOpacity="0.6" />
            <circle cx="200" cy="148" r="7" fill={accent} fillOpacity="0.6" />
            <circle cx="230" cy="135" r="7" fill={accent} fillOpacity="0.6" />
          </g>
        );

      case 'cardigan':
      case 'sweater':
      case 'shrug':
        return (
          <g>
            {/* Sleeves */}
            <path d="M142 74 L74 150 L102 172 L138 128" fill={main} stroke={stroke} strokeOpacity="0.22" strokeWidth="2" />
            <path d="M258 74 L326 150 L298 172 L262 128" fill={main} stroke={stroke} strokeOpacity="0.22" strokeWidth="2" />
            {/* Torso */}
            <rect x="136" y="72" width="128" height={motif === 'shrug' ? 76 : 162} rx="12" fill={main} stroke={stroke} strokeOpacity="0.22" strokeWidth="2" />
            {/* Ribbed placket or neckline */}
            <rect x="192" y="72" width="16" height={motif === 'shrug' ? 40 : 162} fill={cream} fillOpacity="0.85" />
            {motif === 'cardigan' && (
              <>
                <rect x="148" y="90" width="38" height="38" rx="4" fill={accent} fillOpacity="0.55" />
                <rect x="214" y="90" width="38" height="38" rx="4" fill={accent} fillOpacity="0.55" />
                <rect x="148" y="140" width="38" height="38" rx="4" fill={cream} fillOpacity="0.6" />
                <rect x="214" y="140" width="38" height="38" rx="4" fill={cream} fillOpacity="0.6" />
                <circle cx="200" cy="118" r="4" fill={stroke} />
                <circle cx="200" cy="156" r="4" fill={stroke} />
                <circle cx="200" cy="194" r="4" fill={stroke} />
              </>
            )}
            {motif === 'sweater' && (
              <>
                <rect x="136" y="114" width="128" height="24" fill={accent} fillOpacity="0.6" />
                <rect x="136" y="162" width="128" height="24" fill={cream} fillOpacity="0.65" />
              </>
            )}
          </g>
        );

      case 'crop-top':
      case 'halter-top':
        return (
          <g>
            {/* Straps */}
            {motif === 'halter-top' ? (
              <path d="M164 110 L200 48 L236 110" fill="none" stroke={main} strokeWidth="8" strokeLinecap="round" />
            ) : (
              <>
                <line x1="152" y1="68" x2="152" y2="112" stroke={main} strokeWidth="9" strokeLinecap="round" />
                <line x1="248" y1="68" x2="248" y2="112" stroke={main} strokeWidth="9" strokeLinecap="round" />
              </>
            )}
            <path d="M132 110 Q200 132 268 110 L274 206 Q200 220 126 206 Z" fill={main} stroke={stroke} strokeOpacity="0.22" strokeWidth="2" />
            {/* Scalloped hem */}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle key={i} cx={138 + i * 24.8} cy="212" r="10" fill={main} />
            ))}
            <circle cx="200" cy="156" r="18" fill={accent} fillOpacity="0.6" />
            <circle cx="200" cy="156" r="7" fill={cream} />
          </g>
        );

      case 'skirt':
        return (
          <g>
            <rect x="148" y="64" width="104" height="22" rx="6" fill={accent} />
            <path d="M148 86 L252 86 L296 244 Q200 260 104 244 Z" fill={main} stroke={stroke} strokeOpacity="0.22" strokeWidth="2" />
            <path d="M136 138 Q200 154 264 138" fill="none" stroke={accent} strokeWidth="8" strokeDasharray="8 6" />
            <path d="M122 188 Q200 206 278 188" fill="none" stroke={cream} strokeWidth="8" strokeDasharray="8 6" />
          </g>
        );

      case 'bucket-hat':
        return (
          <g>
            <path d="M132 142 C132 82, 268 82, 268 142 Z" fill={cream} stroke={stroke} strokeOpacity="0.22" strokeWidth="2" />
            <rect x="132" y="138" width="136" height="44" fill={main} fillOpacity="0.35" stroke={stroke} strokeOpacity="0.18" />
            {[160, 200, 240].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="160" r="13" fill={main} />
                <circle cx={cx} cy="160" r="5" fill={cream} />
              </g>
            ))}
            <path d="M90 218 Q200 245 310 218 L268 182 L132 182 Z" fill={cream} stroke={stroke} strokeOpacity="0.25" strokeWidth="2" />
          </g>
        );

      case 'leg-warmers':
      case 'gloves':
        return (
          <g>
            {[-46, 46].map((offset, idx) => (
              <g key={idx} transform={`translate(${offset}, 0)`}>
                <rect x="166" y="76" width="68" height="156" rx="14" fill={main} stroke={stroke} strokeOpacity="0.22" strokeWidth="2" />
                <rect x="166" y="76" width="68" height="30" rx="8" fill={accent} fillOpacity="0.55" />
                <rect x="166" y="200" width="68" height="32" rx="8" fill={accent} fillOpacity="0.55" />
                {motif === 'gloves' && (
                  <path
                    d={idx === 0 ? 'M166 138 L146 122 L152 154 L166 164' : 'M234 138 L254 122 L248 154 L234 164'}
                    fill={main}
                    stroke={stroke}
                    strokeOpacity="0.22"
                    strokeWidth="2"
                  />
                )}
                {motif === 'leg-warmers' && (
                  <g transform="translate(200 106)">
                    <path d="M0 0 C-14 -10, -20 6, -3 5 Z" fill={cream} />
                    <path d="M0 0 C14 -10, 20 6, 3 5 Z" fill={cream} />
                  </g>
                )}
              </g>
            ))}
          </g>
        );

      case 'hair-bow':
        return (
          <g transform="translate(200 148)">
            <path d="M-8 -8 C-78 -62, -108 18, -14 14 Z" fill={main} stroke={cream} strokeWidth="3" strokeDasharray="5 4" />
            <path d="M8 -8 C78 -62, 108 18, 14 14 Z" fill={main} stroke={cream} strokeWidth="3" strokeDasharray="5 4" />
            <path d="M-10 12 L-54 88 L-26 94 L-2 16 Z" fill={main} fillOpacity="0.88" />
            <path d="M10 12 L54 88 L26 94 L2 16 Z" fill={main} fillOpacity="0.88" />
            <rect x="-15" y="-16" width="30" height="36" rx="10" fill={accent} stroke={cream} strokeWidth="2" />
          </g>
        );

      case 'headband':
        return (
          <g>
            <path d="M102 180 C110 75, 290 75, 298 180" fill="none" stroke={cream} strokeWidth="14" strokeLinecap="round" />
            {[132, 165, 200, 235, 268].map((x, idx) => {
              const y = idx === 2 ? 98 : idx === 1 || idx === 3 ? 108 : 132;
              return (
                <g key={x}>
                  <circle cx={x} cy={y} r="17" fill={main} />
                  <circle cx={x} cy={y} r="7" fill={accent} />
                </g>
              );
            })}
          </g>
        );

      case 'scrunchie':
        return (
          <g transform="translate(200 150)">
            {Array.from({ length: 14 }).map((_, i) => {
              const angle = (i * Math.PI * 2) / 14;
              const cx = Math.cos(angle) * 56;
              const cy = Math.sin(angle) * 56;
              return <circle key={i} cx={cx} cy={cy} r="28" fill={i % 2 === 0 ? main : accent} fillOpacity="0.82" />;
            })}
            <circle cx="0" cy="0" r="34" fill={cream} />
          </g>
        );

      case 'flower-clip':
      case 'butterfly':
        return (
          <g>
            {[-56, 56].map((dx, i) => (
              <g key={i} transform={`translate(${200 + dx}, 150)`}>
                {motif === 'flower-clip' ? (
                  <>
                    {[0, 72, 144, 216, 288].map((deg) => (
                      <circle
                        key={deg}
                        cx={Math.cos((deg * Math.PI) / 180) * 24}
                        cy={Math.sin((deg * Math.PI) / 180) * 24}
                        r="18"
                        fill={i === 0 ? main : accent}
                      />
                    ))}
                    <circle cx="0" cy="0" r="12" fill={cream} />
                  </>
                ) : (
                  <>
                    <ellipse cx="-18" cy="-12" rx="22" ry="18" fill={i === 0 ? main : accent} />
                    <ellipse cx="18" cy="-12" rx="22" ry="18" fill={i === 0 ? main : accent} />
                    <ellipse cx="-14" cy="16" rx="16" ry="14" fill={i === 0 ? main : accent} fillOpacity="0.85" />
                    <ellipse cx="14" cy="16" rx="16" ry="14" fill={i === 0 ? main : accent} fillOpacity="0.85" />
                    <rect x="-3" y="-20" width="6" height="44" rx="3" fill={stroke} />
                  </>
                )}
              </g>
            ))}
          </g>
        );

      case 'phone-charm':
        return (
          <g>
            <path d="M160 66 C140 120, 260 120, 240 66" fill="none" stroke={cream} strokeWidth="6" />
            {[155, 175, 195, 215, 235, 245].map((x, idx) => (
              <circle key={idx} cx={x} cy={76 + Math.sin(idx) * 22} r="8" fill={cream} stroke={stroke} strokeOpacity="0.2" />
            ))}
            {/* Crochet Strawberry */}
            <path d="M200 132 C164 132, 162 198, 200 226 C238 198, 236 132, 200 132 Z" fill={main} />
            <path d="M180 134 Q200 116 220 134 L208 148 L192 148 Z" fill={sage} />
            <circle cx="190" cy="166" r="2.5" fill={cream} />
            <circle cx="210" cy="172" r="2.5" fill={cream} />
            <circle cx="200" cy="192" r="2.5" fill={cream} />
          </g>
        );

      case 'tulip-bouquet':
      case 'rose':
      case 'sunflower':
      case 'daisy-flower':
      case 'lavender-sprig':
      case 'mixed-bouquet':
        return (
          <g>
            {/* Wrapping cone */}
            <path d="M138 148 L262 148 L216 254 L184 254 Z" fill="#EFE4D5" stroke={stroke} strokeOpacity="0.2" strokeWidth="2" />
            <path d="M168 186 Q200 202 232 186" fill="none" stroke={main} strokeWidth="8" strokeLinecap="round" />
            {/* Stems & Leaves */}
            <line x1="200" y1="154" x2="200" y2="96" stroke={sage} strokeWidth="6" />
            <line x1="176" y1="154" x2="162" y2="108" stroke={sage} strokeWidth="5" />
            <line x1="224" y1="154" x2="238" y2="108" stroke={sage} strokeWidth="5" />
            {motif === 'sunflower' ? (
              <g transform="translate(200 100)">
                {Array.from({ length: 12 }).map((_, i) => (
                  <ellipse
                    key={i}
                    cx="0"
                    cy="-32"
                    rx="9"
                    ry="20"
                    transform={`rotate(${i * 30})`}
                    fill={main}
                  />
                ))}
                <circle cx="0" cy="0" r="22" fill={accent} />
              </g>
            ) : motif === 'lavender-sprig' ? (
              [162, 200, 238].map((x, idx) => (
                <g key={x} transform={`translate(${x}, ${idx === 1 ? 82 : 96})`}>
                  {[0, 14, 28, 42].map((dy) => (
                    <ellipse key={dy} cx="0" cy={dy} rx="10" ry="7" fill={main} />
                  ))}
                </g>
              ))
            ) : (
              <>
                <circle cx="162" cy="108" r="24" fill={accent} />
                <circle cx="238" cy="108" r="24" fill={main} />
                <circle cx="200" cy="88" r="28" fill={main} stroke={cream} strokeWidth="3" />
                {motif === 'daisy-flower' && <circle cx="200" cy="88" r="10" fill={accent} />}
              </>
            )}
          </g>
        );

      case 'teddy-bear':
      case 'bunny':
      case 'cat':
      case 'duck':
      case 'strawberry':
      case 'custom-amigurumi':
        return (
          <g transform="translate(200 156)">
            {motif === 'bunny' && (
              <>
                <ellipse cx="-26" cy="-76" rx="14" ry="38" transform="rotate(-12 -26 -76)" fill={main} />
                <ellipse cx="26" cy="-76" rx="14" ry="38" transform="rotate(12 26 -76)" fill={main} />
              </>
            )}
            {motif === 'teddy-bear' && (
              <>
                <circle cx="-38" cy="-58" r="18" fill={main} />
                <circle cx="38" cy="-58" r="18" fill={main} />
              </>
            )}
            {motif === 'cat' && (
              <>
                <polygon points="-44,-40 -34,-82 -8,-52" fill={main} />
                <polygon points="44,-40 34,-82 8,-52" fill={main} />
              </>
            )}
            {/* Head + Body */}
            <ellipse cx="0" cy="36" rx="44" ry="48" fill={main} stroke={stroke} strokeOpacity="0.2" strokeWidth="2" />
            <circle cx="0" cy="-24" r="46" fill={main} stroke={stroke} strokeOpacity="0.2" strokeWidth="2" />
            {/* Face */}
            <circle cx="-16" cy="-28" r="4" fill="#2D2228" />
            <circle cx="16" cy="-28" r="4" fill="#2D2228" />
            {motif === 'duck' ? (
              <ellipse cx="0" cy="-14" rx="14" ry="7" fill="#EEA760" />
            ) : (
              <ellipse cx="0" cy="-16" rx="14" ry="10" fill={cream} />
            )}
            <circle cx="0" cy="-17" r="4" fill={stroke} />
            {/* Bow */}
            <path d="M0 16 L-18 6 L-18 26 Z" fill={accent} />
            <path d="M0 16 L18 6 L18 26 Z" fill={accent} />
          </g>
        );

      case 'cushion':
      case 'coaster':
      case 'plant-pot':
      case 'blanket':
      case 'table-decor':
      case 'hanging-flowers':
        return (
          <g>
            {motif === 'coaster' ? (
              <g transform="translate(200 150)">
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <circle
                    key={deg}
                    cx={Math.cos((deg * Math.PI) / 180) * 52}
                    cy={Math.sin((deg * Math.PI) / 180) * 52}
                    r="24"
                    fill={main}
                  />
                ))}
                <circle cx="0" cy="0" r="46" fill={cream} />
                <circle cx="0" cy="0" r="24" fill={accent} fillOpacity="0.65" />
              </g>
            ) : motif === 'plant-pot' ? (
              <g>
                <path d="M178 134 C162 84, 198 74, 200 134" fill={sage} />
                <path d="M222 134 C238 84, 202 74, 200 134" fill={sage} />
                <path d="M142 134 L258 134 L242 232 Q200 244 158 232 Z" fill={main} stroke={cream} strokeWidth="4" strokeDasharray="6 4" />
              </g>
            ) : motif === 'hanging-flowers' ? (
              <g>
                <path d="M110 86 Q200 120 290 86" fill="none" stroke={sage} strokeWidth="5" />
                {[140, 200, 260].map((x, idx) => (
                  <g key={x}>
                    <line x1={x} y1="102" x2={x} y2={195 + idx * 14} stroke={sage} strokeWidth="4" />
                    <circle cx={x} cy={155} r="14" fill={main} />
                    <circle cx={x} cy={195 + idx * 14} r="16" fill={accent} />
                  </g>
                ))}
              </g>
            ) : (
              <g>
                <rect x="108" y="76" width="184" height="148" rx="18" fill={main} stroke={cream} strokeWidth="4" />
                <rect x="132" y="100" width="136" height="100" rx="10" fill={cream} fillOpacity="0.55" />
                <circle cx="200" cy="150" r="34" fill={accent} fillOpacity="0.8" />
                <circle cx="200" cy="150" r="14" fill={cream} />
              </g>
            )}
          </g>
        );
    }
  };

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#F5EEF0] ${className}`}
      role="img"
      aria-label={label || 'Handmade crochet illustration'}
    >
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full select-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={`glow-${motif}`} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F2E7EA" stopOpacity="0.85" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#glow-${motif})`} />
        {/* Subtle studio linen horizon */}
        <line x1="36" y1="248" x2="364" y2="248" stroke="#6E5D66" strokeOpacity="0.14" strokeWidth="1.5" />
        <ellipse cx="200" cy="252" rx="92" ry="9" fill="#6E5D66" fillOpacity="0.08" />
        {renderShape()}
      </svg>
    </div>
  );
}
