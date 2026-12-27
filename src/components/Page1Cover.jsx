import PhotoSlot from './PhotoSlot'
import EditableText from './EditableText'
import SanskaraCrest from './SanskaraCrest'

// 1:1 Vanguard-style ransom cutouts: exact color palette, distressed paper & font pairing
const RANSOM_THE = [
  {
    ch: 'T',
    bg: '#f2eee7',
    fg: '#1a1817',
    font: 'font-grotesk font-black',
    rot: '-9deg',
    size: 'text-[27px]',
    sizeBox: 'w-[10.5mm] h-[11mm]',
  },
  {
    ch: 'H',
    bg: '#cf93bd',
    fg: '#1a1817',
    font: 'font-oswald font-bold',
    rot: '5deg',
    size: 'text-[26px]',
    sizeBox: 'w-[10.5mm] h-[11mm]',
  },
  {
    ch: 'e',
    bg: '#5c3822',
    fg: '#f2be6b',
    font: 'font-baskerville italic font-bold',
    rot: '-18deg',
    size: 'text-[26px]',
    sizeBox: 'w-[10.5mm] h-[10.5mm]',
  },
]

const RANSOM_FAREWELL = [
  // Matches orange thin geometric 'V'
  { ch: 'F', bg: '#ea5a22', fg: '#1e1612', font: 'font-grotesk font-light', rot: '-16deg', size: 'text-[76px]', w: 'w-[24mm]', h: 'h-[28mm]', y: 'translate-y-[8px]', z: 26 },
  // Matches hot crimson heavy black wedge 'A'
  { ch: 'A', bg: '#d41b3f', fg: '#141111', font: 'font-anton', rot: '11deg', size: 'text-[80px]', w: 'w-[25mm]', h: 'h-[29mm]', y: '-translate-y-[3px]', z: 27 },
  // Matches distressed dark charcoal white serif 'N'
  { ch: 'R', bg: '#3e3c3b', fg: '#f6f2eb', font: 'font-baskerville font-bold', rot: '-2deg', size: 'text-[66px]', w: 'w-[24mm]', h: 'h-[26mm]', y: 'translate-y-[1px]', z: 23, shadowText: '3px 3px 0 rgba(0,0,0,0.6)' },
  // Matches slate-teal card with HIGH-CONTRAST bright tangerine-gold 'E'
  { ch: 'E', bg: '#1e4e5a', fg: '#ffbe3d', font: 'font-playfair font-black', rot: '-11deg', size: 'text-[76px]', w: 'w-[25mm]', h: 'h-[27mm]', y: '-translate-y-[6px]', z: 25, shadowText: '2px 3px 0 rgba(12,18,22,0.72)' },
  // Matches weathered grey card italic orange serif 'W'
  { ch: 'W', bg: '#626c6d', fg: '#ff9633', font: 'font-instrument italic', rot: '10deg', size: 'text-[72px]', w: 'w-[24mm]', h: 'h-[26mm]', y: 'translate-y-[5px]', z: 24, shadowText: '2px 2px 0 rgba(20,18,16,0.55)' },
  // Matches crisp cream card BOLD dark forest-green stencil 'E'
  { ch: 'E', bg: '#faf7f0', fg: '#0c5228', font: 'font-stencil', rot: '-9deg', size: 'text-[72px]', w: 'w-[24.5mm]', h: 'h-[26.5mm]', y: '-translate-y-[6px]', z: 26, shadowText: '2px 2px 0 rgba(12,82,40,0.18)' },
  // Matches deep berry-magenta card cream bold serif 'R'
  { ch: 'L', bg: '#8a1c55', fg: '#f6f2eb', font: 'font-baskerville font-bold', rot: '3deg', size: 'text-[68px]', w: 'w-[23.5mm]', h: 'h-[27mm]', y: 'translate-y-[2px]', z: 22 },
  // Matches matte charcoal-black card white serif 'D'
  { ch: 'L', bg: '#252322', fg: '#f8f4ed', font: 'font-baskerville font-bold', rot: '12deg', size: 'text-[68px]', w: 'w-[23.5mm]', h: 'h-[27.5mm]', y: 'translate-y-[5px]', z: 25 },
]

const RANSOM_TIMES = [
  { ch: 'T', bg: '#124e2b', fg: '#f6f2eb', font: 'font-stencil', rot: '-6deg' },
  { ch: 'I', bg: '#252322', fg: '#f2be6b', font: 'font-baskerville font-bold', rot: '6deg' },
  { ch: 'M', bg: '#d41b3f', fg: '#f8f4ed', font: 'font-anton', rot: '-5deg' },
  { ch: 'E', bg: '#f4f0e8', fg: '#1c1917', font: 'font-garamond font-bold border border-black/35', rot: '5deg' },
  { ch: 'S', bg: '#ea5a22', fg: '#1e1612', font: 'font-grotesk font-bold', rot: '-7deg' },
]

const NEWS_LEFT =
  'In a year that flew by faster than any final bell, Class of 2025–2027 turned every ordinary Tuesday into a story worth printing. From morning assembly whispers and borrowed notes to courtyard laughs, Onam mornings, Green Marathon runs, and spontaneous bus anthems on the road to Wayanad, the corridors of Sanskara School never stayed quiet for long. Friends showed up with emergency pens, shared tiffins, last-minute derivations, and impossible jokes nobody else could ever explain. Somewhere between unit tests and farewell rehearsals, strangers became a family.'

const NEWS_RIGHT =
  'Every page of this final print edition preserves a chapter that refuses to fade. Inside you will find high-contrast throwback snapshots, taped-up Polaroids on dark charcoal paper, and heartfelt notes from the mentors who watched us grow through every stumble and triumph. Teachers reminded us to stay curious, stay kind, and dream fearlessly beyond the gates. Years from now, when we pull this zine off a dusty shelf, we will hear the exact laughter, remember the exact seats by the window, and be grateful we lived every loud, unforgettable minute together.'

export default function Page1Cover({
  data,
  edition,
  onUpdateEdition,
  onUpdateRoot,
}) {
  return (
    <section
      className="magazine-page flex flex-col justify-between overflow-hidden select-none relative"
      style={{
        backgroundColor: '#dcd9d2',
        backgroundImage:
          'radial-gradient(rgba(20,18,16,0.06) 0.75px, transparent 0.75px), linear-gradient(180deg, rgba(245,243,238,0.6) 0%, rgba(205,201,193,0.45) 100%)',
        backgroundSize: '7px 7px, 100% 100%',
        border: '5.5mm solid #facc15',
      }}
      aria-label="Page 1 Front Cover"
    >
      {/* Dense micro newspaper columns down extreme LEFT & RIGHT edges (full-bleed Vanguard look) */}
      <div
        className="pointer-events-none absolute top-[44mm] bottom-[8mm] left-[2.2mm] w-[18mm] font-garamond text-[5.9px] leading-[1.32] text-[#292524]/75 text-justify overflow-hidden z-0"
        aria-hidden="true"
      >
        <p className="m-0 mb-2">{NEWS_LEFT}</p>
        <p className="m-0 mb-2">{NEWS_RIGHT}</p>
        <p className="m-0">{NEWS_LEFT}</p>
      </div>
      <div
        className="pointer-events-none absolute top-[44mm] bottom-[8mm] right-[2.2mm] w-[18mm] font-garamond text-[5.9px] leading-[1.32] text-[#292524]/75 text-justify overflow-hidden z-0"
        aria-hidden="true"
      >
        <p className="m-0 mb-2">{NEWS_RIGHT}</p>
        <p className="m-0 mb-2">{NEWS_LEFT}</p>
        <p className="m-0">{NEWS_RIGHT}</p>
      </div>

      {/* Registration crop marks & CMYK press dots along outer edges (authentic print-zine detail) */}
      <div className="pointer-events-none absolute top-[2.5mm] left-[2.5mm] z-[35] opacity-55">
        <div className="w-[4mm] h-[0.6px] bg-[#141210]" />
        <div className="w-[0.6px] h-[4mm] bg-[#141210] -mt-[0.6px]" />
      </div>
      <div className="pointer-events-none absolute top-[2.5mm] right-[2.5mm] z-[35] opacity-55 flex flex-col items-end">
        <div className="w-[4mm] h-[0.6px] bg-[#141210]" />
        <div className="w-[0.6px] h-[4mm] bg-[#141210] -mt-[0.6px]" />
      </div>
      <div className="pointer-events-none absolute bottom-[2.5mm] left-[2.5mm] z-[35] opacity-55 flex items-center gap-[1.2mm]">
        <span className="w-[1.8mm] h-[1.8mm] rounded-full bg-[#06b6d4]" />
        <span className="w-[1.8mm] h-[1.8mm] rounded-full bg-[#ec4899]" />
        <span className="w-[1.8mm] h-[1.8mm] rounded-full bg-[#facc15]" />
        <span className="w-[1.8mm] h-[1.8mm] rounded-full bg-[#141210]" />
      </div>

      {/* Subtle decorative B&W snapshot peeking off the right edge like the reference */}
      <div
        className="pointer-events-none absolute right-[-8mm] bottom-[34mm] w-[28mm] h-[40mm] rotate-[16deg] opacity-75 shadow-md overflow-hidden border-2 border-[#f4efe6] z-[5]"
        aria-hidden="true"
      >
        <img
          src="./photos/p66.jpg"
          alt="Decorative peek"
          className="w-full h-full object-cover vanguard-bw-grade"
        />
      </div>

      {/* Playful hand-drawn zine margin doodles & starbursts */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full z-[33]"
        viewBox="0 0 794 1123"
        fill="none"
      >
        <path d="M26 24 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3 Z" fill="#ea5a22" />
        <path d="M52 16 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2 Z" fill="#141210" />
        <g transform="translate(766, 200)" stroke="#d41b3f" strokeWidth="2.4" strokeLinecap="round">
          <path d="M0 -8 V8 M-7 -4 L7 4 M-7 4 L7 -4" />
        </g>
        <path d="M774 340 v14 M767 347 h14" stroke="#141210" strokeWidth="1.8" opacity="0.6" />
        <path d="M18 468 Q32 482 22 504" stroke="#141210" strokeWidth="2" strokeDasharray="3 3" />
        <path d="M18 498 l4 8 l6 -6" stroke="#141210" strokeWidth="2" strokeLinecap="round" />
        <path d="M20 976 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3 Z" fill="#141210" opacity="0.7" />
        <path d="M138 1096 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z" fill="#ea5a22" />
      </svg>

      {/* Torn masking tape holding top-left edge of centerpiece */}
      <div
        className="pointer-events-none absolute top-[72mm] left-[2mm] w-[18mm] h-[4.6mm] -rotate-[28deg] z-[34] shadow-sm"
        style={{
          background: 'rgba(241, 229, 198, 0.88)',
          borderLeft: '1px dashed rgba(100,85,55,0.3)',
          borderRight: '1px dashed rgba(100,85,55,0.3)',
        }}
      />

      {/* Small vintage rubber stamp pill top-left margin */}
      <div
        className="pointer-events-none absolute top-[21mm] left-[3mm] z-[34] -rotate-[9deg] border border-[#b91c1c] bg-[#f4efe6]/88 px-1.5 py-[1px] font-mono-zine text-[5.4px] font-bold tracking-[0.16em] text-[#b91c1c] uppercase shadow-sm"
      >
        ★ ISSUE 01
      </div>

      {/* Tiny barcode sticker tucked bottom-right margin */}
      <div className="pointer-events-none absolute bottom-[2.2mm] right-[16mm] z-[34] flex items-center gap-1 opacity-78">
        <div className="h-[3.5mm] flex items-stretch gap-[0.8px]">
          {[1.5,0.8,2.2,0.8,1.5,0.8,1,2,1.2,0.8,1.8,0.8,1.4].map((w, i) => (
            <span key={i} className="bg-[#141210]" style={{ width: `${w}px` }} />
          ))}
        </div>
        <span className="font-mono-zine text-[5px] tracking-[0.12em] text-[#292524]">
          2025-27
        </span>
      </div>

      {/* MAIN FULL-BLEED STACK */}
      <div className="relative z-10 flex flex-col h-full justify-between px-[5.5mm] pt-[6.5mm] pb-[5mm]">
        {/* HEADER: Classic Garamond small-rule line + heavy ghost headline + HUGE ransom cutouts */}
        <header className="relative flex flex-col items-center shrink-0">
          {/* Thin elegant Garamond line matching "—— CLUB SHOWCASE ——" in reference */}
          <div className="w-full flex items-center justify-center gap-3.5 mb-[1.5mm]">
            <span className="h-[0.8px] w-[24mm] bg-[#1c1a18]/75" />
            <EditableText
              value={data.topHeader}
              onChange={(v) => onUpdateRoot('topHeader', v)}
              className="font-garamond font-medium text-[15px] tracking-[0.12em] text-[#1c1a18] uppercase text-center leading-none"
            />
            <span className="h-[0.8px] w-[24mm] bg-[#1c1a18]/75" />
          </div>

          {/* Solid heavy ghost line directly behind ransom cutouts (like "BROOKLYN COLLEGE" in reference) */}
          <div className="relative w-full text-center pointer-events-none -mb-[9mm]">
            <div className="font-archivo text-[22px] tracking-[0.04em] text-[#3a3836]/90 uppercase leading-none whitespace-nowrap">
              {data.schoolName} · {data.academicYear}
            </div>
            <div className="font-anton text-[88px] tracking-[0.02em] text-[#2a2826]/78 uppercase leading-[0.8] whitespace-nowrap -mt-[1mm]">
              FAREWELL
            </div>
          </div>

          {/* GIANT OVERLAPPING RANSOM-NOTE MASTHEAD ("THE FAREWELL TIMES") */}
          <div className="relative w-full flex flex-col items-center -mt-[19mm] z-20">
            {/* Row 1: "THE" tilted top-left + Edition Stamp cleanly INSIDE top-right edge */}
            <div className="w-full flex items-end justify-between pl-[1mm] pr-[1mm] mb-[-4.5mm] relative z-30">
              <div className="flex items-center -space-x-[1.5px]">
                {RANSOM_THE.map((t, i) => (
                  <span
                    key={i}
                    className={`${t.font} ${t.sizeBox} ${t.size} vanguard-halftone-card inline-flex items-center justify-center leading-none shadow-[3px_6px_12px_rgba(0,0,0,0.48)] border border-black/10`}
                    style={{
                      backgroundColor: t.bg,
                      color: t.fg,
                      transform: `rotate(${t.rot})`,
                    }}
                  >
                    {t.ch}
                  </span>
                ))}
              </div>

              {/* Compact tilted edition stamp — ALWAYS 100% inside page border */}
              <div
                className="px-2.5 py-1 rotate-[3deg] text-[#fdfaf3] shadow-[2px_4px_0_rgba(20,18,16,0.88)] border-[1.8px] border-[#141210] text-center mr-[1mm]"
                style={{ backgroundColor: edition.accentColor }}
              >
                <div className="font-oswald font-bold text-[10.5px] tracking-[0.08em] leading-none uppercase whitespace-nowrap">
                  {edition.badge}
                </div>
                <div className="font-mono-zine text-[5.5px] tracking-[0.16em] uppercase mt-0.5 text-amber-100 whitespace-nowrap">
                  ★ {data.academicYear} ★
                </div>
              </div>
            </div>

            {/* Row 2: MASSIVE "FAREWELL" spanning nearly edge-to-edge with exact Vanguard fonts & textures */}
            <div className="w-full flex items-center justify-center -space-x-[5px] leading-none px-[1mm]">
              {RANSOM_FAREWELL.map((item, idx) => (
                <span
                  key={idx}
                  className={`${item.font} ${item.w} ${item.h} ${item.size} ${item.y} vanguard-halftone-card relative inline-flex items-center justify-center leading-none shadow-[0_9px_18px_rgba(0,0,0,0.48)] border border-black/15 shrink-0`}
                  style={{
                    backgroundColor: item.bg,
                    color: item.fg,
                    transform: `rotate(${item.rot})`,
                    zIndex: item.z,
                    textShadow: item.shadowText || 'none',
                  }}
                >
                  {item.ch}
                </span>
              ))}
            </div>

            {/* Row 3: Bold "TIMES" overlapping bottom edge of FAREWELL */}
            <div className="flex items-center justify-center gap-[5px] -mt-[3mm] relative z-30">
              {RANSOM_TIMES.map((item, idx) => (
                <span
                  key={idx}
                  className={`${item.font} vanguard-halftone-card text-[27px] px-3 py-[2px] leading-none tracking-[0.08em] shadow-[0_6px_14px_rgba(0,0,0,0.42)]`}
                  style={{
                    backgroundColor: item.bg,
                    color: item.fg,
                    transform: `rotate(${item.rot})`,
                  }}
                >
                  {item.ch}
                </span>
              ))}
            </div>
          </div>
        </header>

        {/* HUGE SCISSOR-CUTOUT 2-PHOTO CENTERPIECE (DOMINATES THE PAGE!) */}
        <div className="relative flex-1 min-h-0 -mt-[3mm] mb-[1mm] flex flex-col justify-center">
          {/* Cream/paper rough hand-cut halo behind the dark cutout (exact Vanguard cutout look!) */}
          <div
            className="absolute inset-0 bg-[#ebe4d4] translate-y-[-1.5px] shadow-[0_14px_34px_rgba(0,0,0,0.48)]"
            style={{
              clipPath:
                'polygon(1.6% 2.6%, 7.8% 0.2%, 15.8% 2.2%, 23.8% 0%, 33.8% 1.8%, 43.8% 0.2%, 54.8% 1.6%, 65.8% 0%, 75.8% 2%, 85.8% 0.2%, 93.8% 2.2%, 99.2% 0.8%, 100% 10%, 99% 24%, 100% 38%, 98.8% 54%, 100% 70%, 99% 85%, 97.8% 98.8%, 88% 99.8%, 72% 98.8%, 54% 100%, 36% 98.8%, 18% 99.8%, 1.4% 99%, 0.2% 86%, 1.2% 72%, 0% 56%, 1.1% 40%, 0% 24%)',
            }}
          />

          {/* Main rough jagged cutout holding BOTH clickable photos */}
          <div
            className="relative w-[calc(100%-3mm)] h-[calc(100%-3mm)] mx-auto flex flex-col bg-[#1b1a18] overflow-hidden"
            style={{
              clipPath:
                'polygon(1.8% 3%, 8% 0.5%, 16% 2.5%, 24% 0%, 34% 2%, 44% 0.3%, 55% 1.8%, 66% 0%, 76% 2.2%, 86% 0.4%, 94% 2.4%, 99% 1%, 100% 10%, 98.8% 24%, 100% 38%, 98.6% 54%, 100% 70%, 98.8% 85%, 97.6% 98.5%, 88% 99.6%, 72% 98.6%, 54% 100%, 36% 98.5%, 18% 99.7%, 1.6% 98.8%, 0.4% 86%, 1.4% 72%, 0% 56%, 1.3% 40%, 0.2% 24%)',
            }}
          >
            {/* PHOTO 1 — HUGE COLOR HERO CLASS PHOTO (proportioned so ALL 13 Commerce & Science faces fit cleanly!) */}
            <div className="relative w-full flex-[1.06] min-h-0 bg-[#141210]">
              <PhotoSlot
                src={edition.coverPhoto}
                alt={`${edition.label} Class Group Photo`}
                objectPosition={edition.coverPhotoPosition}
                label={`${edition.badge} Main Hero Photo`}
                imgClassName="vanguard-photo-grade"
                onUpload={(url) => onUpdateEdition('coverPhoto', url)}
                className="w-full h-full"
              />
              {/* Small vintage "KEEP FOREVER" tape tab peeking on top-right corner */}
              <div
                className="pointer-events-none absolute top-[3.5mm] right-[4mm] z-20 px-2 py-0.5 rotate-[3deg] bg-[#facc15] text-[#141210] shadow font-mono-zine text-[6.2px] font-bold tracking-[0.18em] uppercase"
              >
                ★ KEEP FOREVER ★
              </div>
            </div>

            {/* Subtle dark torn divider strip with Class of '27 script + tiny paperclip */}
            <div className="relative z-20 -my-[3.8mm] py-[1.2mm] px-4 flex items-center justify-center pointer-events-none">
              <div className="relative bg-[#161513]/92 px-5 py-1 border border-white/25 shadow-lg -rotate-[1deg]">
                <EditableText
                  value={edition.coverSecondCaption || "Class of '27 · A year of memories"}
                  onChange={(v) => onUpdateEdition('coverSecondCaption', v)}
                  className="font-caveat font-bold text-[20px] leading-none text-[#f8f4ec] pointer-events-auto"
                />
                <span className="absolute -top-[1.5mm] -right-[2.5mm] w-[4mm] h-[4mm] rounded-full bg-[#ea5a22] border border-white shadow" />
              </div>
            </div>

            {/* PHOTO 2 — GRAINY MONOCHROME MEMORY BAND */}
            <div className="relative w-full flex-[1.12] min-h-0 bg-[#141210]">
              <PhotoSlot
                src={edition.coverBackdropPhoto}
                alt={`${edition.label} Second Cover Photo`}
                objectPosition="center 32%"
                label={`${edition.badge} Second Cover Photo (B&W)`}
                imgClassName="vanguard-bw-grade"
                onUpload={(url) => onUpdateEdition('coverBackdropPhoto', url)}
                className="w-full h-full"
              />

              {/* Dark halftone newsprint bottom strip with tagline */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 pt-[14mm] pb-[4.8mm] pl-[10mm] pr-[26mm]"
                style={{
                  background:
                    'linear-gradient(to top, rgba(16,15,13,0.96) 0%, rgba(16,15,13,0.85) 58%, transparent 100%)',
                }}
              >
                <EditableText
                  value={data.coverTagline}
                  onChange={(v) => onUpdateRoot('coverTagline', v)}
                  className="font-anton text-[18px] tracking-[0.04em] leading-[1.06] text-[#fdfaf3] uppercase drop-shadow pointer-events-auto"
                />
                <EditableText
                  value={data.coverCaption}
                  onChange={(v) => onUpdateRoot('coverCaption', v)}
                  multiline
                  className="font-garamond text-[8.4px] leading-[1.32] text-stone-200 mt-1 pointer-events-auto"
                />
              </div>
            </div>
          </div>

          {/* Official Sanskara School circular seal in BOTTOM-RIGHT corner (like CUNY badge in ref!) */}
          <div className="absolute bottom-[-2mm] right-[1mm] z-30 drop-shadow-[0_5px_12px_rgba(0,0,0,0.48)]">
            <SanskaraCrest
              customLogo={data.schoolCrest}
              onUploadLogo={(url) => onUpdateRoot('schoolCrest', url)}
              size={66}
            />
          </div>
        </div>

        {/* Minimal bottom colophon */}
        <footer className="flex items-center justify-between px-[14mm] pt-[1mm] shrink-0">
          <span className="font-mono-zine text-[6.2px] tracking-[0.22em] uppercase text-[#44403c]">
            {data.issueMeta}
          </span>
          <span className="font-mono-zine text-[6.2px] tracking-[0.22em] uppercase text-[#44403c]">
            PAGE 01 OF 04 · {edition.shortBadge}
          </span>
        </footer>
      </div>

      {/* UNIFIED ANALOG PRINT GRAIN OVERLAY — covers newsprint, ransom cards, AND photos so it looks genuinely printed on ONE sheet! */}
      <div className="vanguard-grain-top absolute inset-0 z-40 pointer-events-none" />
    </section>
  )
}
