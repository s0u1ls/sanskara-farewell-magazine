import PhotoSlot from './PhotoSlot'
import EditableText from './EditableText'

/**
 * Page 3 — Inside Right: "MEMORIES"
 * Vibrant full-color dark-charcoal scrapbook collage with clean caption-free Polaroids,
 * jagged yellow/magenta cut-paper headline, diagonal 35mm filmstrip, bottom hero cutout,
 * washi tapes, postage stamp, paper airplane, smiley, daisy, music notes, and retro cameras!
 */
export default function Page3Unfiltered({ page3, onUpdatePage3, onUpdateSlot }) {
  const s = (idx) => page3.slots[idx]

  const renderPolaroid = (idx, className = '', tilt = '0deg', tape = 'none') => {
    const item = s(idx)
    return (
      <div
        className={`absolute bg-[#faf7f2] p-[2mm] pb-[5.2mm] shadow-[0_10px_24px_rgba(0,0,0,0.48)] flex flex-col ${className}`}
        style={{ transform: `rotate(${tilt})` }}
      >
        {tape === 'teal' && (
          <div
            className="absolute -top-[2mm] left-1/2 -translate-x-1/2 w-[17mm] h-[4.2mm] -rotate-[3deg] z-20 shadow-sm"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, rgba(15,118,110,0.88) 0 5px, rgba(45,212,191,0.88) 5px 10px)',
            }}
          />
        )}
        {tape === 'coral' && (
          <div
            className="absolute -top-[1.8mm] -right-[2.6mm] w-[15mm] h-[4mm] rotate-[28deg] z-20 shadow-sm"
            style={{
              backgroundColor: 'rgba(244, 63, 94, 0.85)',
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.55) 1.2px, transparent 1.4px)',
              backgroundSize: '5px 5px',
            }}
          />
        )}
        {tape === 'mask' && (
          <div
            className="absolute -top-[2mm] -left-[2.6mm] w-[15mm] h-[4mm] -rotate-[26deg] z-20 shadow-sm"
            style={{
              background: 'rgba(241, 229, 198, 0.88)',
              borderLeft: '1px dashed rgba(120,100,65,0.28)',
              borderRight: '1px dashed rgba(120,100,65,0.28)',
            }}
          />
        )}
        {tape === 'pin' && (
          <div className="w-[4.5mm] h-[4.5mm] rounded-full bg-[#ef4444] border-2 border-[#fef2f2] shadow-md absolute -top-[1.8mm] left-1/2 -translate-x-1/2 z-20" />
        )}
        <PhotoSlot
          src={item.src}
          alt={item.caption}
          objectPosition={item.pos}
          label={`Memories · photo ${idx + 1}`}
          onUpload={(url) => onUpdateSlot(item.id, url)}
          className="w-full flex-1 min-h-0 bg-stone-900"
        />
      </div>
    )
  }

  return (
    <section
      className="magazine-page charcoal-scrapbook-bg relative overflow-hidden select-none text-[#f5f2eb]"
      aria-label="Page 3 Memories Full-Color Scrapbook Collage"
    >
      {/* Subtle grain overlay */}
      <div className="grain-overlay absolute inset-0 z-0 opacity-24" />

      {/* Vintage airmail postage stamp sticker top-center */}
      <div
        className="pointer-events-none absolute top-[10mm] left-[72mm] z-[29] rotate-[7deg] bg-[#fdfaf3] p-[2px] shadow-lg"
        style={{ border: '2px dashed #ef4444' }}
      >
        <div className="border border-[#0f766e] px-2 py-1 text-center leading-tight">
          <div className="font-mono-zine text-[5.4px] tracking-[0.2em] uppercase text-[#0f766e]">
            POSTMARK
          </div>
          <div className="font-anton text-[12px] tracking-[0.06em] text-[#be123c]">
            2027
          </div>
          <div className="font-caveat font-bold text-[10px] text-[#141210] leading-none">
            with love ♥
          </div>
        </div>
      </div>

      {/* TOP-RIGHT: Bold jagged yellow-backed magenta cutout title */}
      <div className="absolute top-[6mm] right-[6mm] z-30 flex flex-col items-end pointer-events-auto">
        <div
          className="px-4 py-1.5 rotate-[2deg] shadow-[0_8px_18px_rgba(0,0,0,0.45)]"
          style={{
            backgroundColor: '#facc15',
            clipPath:
              'polygon(2% 10%, 14% 0%, 28% 8%, 42% 0%, 58% 6%, 72% 0%, 86% 8%, 98% 2%, 100% 34%, 97% 68%, 100% 94%, 84% 100%, 66% 92%, 48% 100%, 30% 92%, 12% 100%, 0% 88%, 2% 48%)',
          }}
        >
          <EditableText
            value={page3.title}
            onChange={(v) => onUpdatePage3('title', v)}
            className="font-marker text-[36px] leading-[0.88] tracking-[0.02em] text-[#9f1239] drop-shadow-[1px_1px_0_rgba(255,255,255,0.4)]"
          />
        </div>
        <div className="mt-1 flex items-center gap-1.5 -rotate-[2deg]">
          <span
            className="px-2 py-0.5 font-mono-zine font-bold text-[8.5px] tracking-[0.18em] text-[#1c1917] shadow"
            style={{ background: 'rgba(241, 229, 198, 0.96)' }}
          >
            {page3.yearPill}
          </span>
          <EditableText
            value={page3.kicker}
            onChange={(v) => onUpdatePage3('kicker', v)}
            className="font-mono-zine text-[6.5px] tracking-[0.2em] text-amber-200 uppercase"
          />
        </div>
      </div>

      {/* TOP-RIGHT COLOR PHOTO PEEKING UNDER THE TITLE */}
      <div
        className="absolute top-[37mm] right-[6mm] w-[88mm] h-[59mm] z-10 bg-[#faf7f2] p-[2mm] shadow-[0_10px_22px_rgba(0,0,0,0.45)]"
        style={{ transform: 'rotate(2deg)' }}
      >
        <div
          className="absolute -top-[2.2mm] left-[16mm] w-[18mm] h-[4.4mm] -rotate-[4deg] z-20 shadow-sm"
          style={{
            backgroundImage:
              'repeating-linear-gradient(45deg, rgba(250,204,21,0.92) 0 5px, rgba(254,240,138,0.92) 5px 10px)',
          }}
        />
        <PhotoSlot
          src={s(4).src}
          alt={s(4).caption}
          objectPosition={s(4).pos}
          label="Memories · sunset group"
          onUpload={(url) => onUpdateSlot(s(4).id, url)}
          className="w-full h-full bg-stone-900"
        />
      </div>

      {/* TOP-LEFT CASCADING STACK OF 3 TILTED POLAROIDS (CLEAN, NO CAPTIONS) */}
      {renderPolaroid(0, 'top-[5mm] left-[5mm] w-[62mm] h-[52mm] z-20', '-9deg', 'pin')}
      {renderPolaroid(1, 'top-[32mm] left-[22mm] w-[68mm] h-[55mm] z-[24]', '-3deg', 'teal')}
      {renderPolaroid(2, 'top-[62mm] left-[4mm] w-[72mm] h-[55mm] z-[26]', '4deg', 'coral')}

      {/* Torn sticker pills filling open dark charcoal pockets (never over faces!) */}
      <div className="torn-strip absolute top-[98mm] right-[10mm] z-[29] bg-[#f43f5e] text-white px-2.5 py-0.5 rotate-[3deg] shadow-md">
        <span className="font-mono-zine text-[6.8px] font-bold tracking-[0.18em] uppercase">
          GOOD VIBES ONLY
        </span>
      </div>
      <div className="torn-strip absolute top-[149mm] left-[4mm] z-[30] bg-[#38bdf8] text-[#0c4a6e] px-2.5 py-0.5 -rotate-[5deg] shadow-md">
        <span className="font-marker text-[9.5px] tracking-wide">
          best chapter!
        </span>
      </div>
      <div className="torn-strip absolute top-[120mm] left-[6mm] z-[30] bg-[#fde047] text-[#141210] px-2 py-0.5 rotate-[4deg] shadow-md">
        <span className="font-mono-zine text-[6.5px] font-bold tracking-[0.18em] uppercase">
          ★ UNFILTERED
        </span>
      </div>
      <div
        className="pointer-events-none absolute top-[62mm] right-[1mm] w-[14mm] h-[4mm] rotate-[86deg] z-[31] shadow-sm"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, rgba(244,63,94,0.88) 0 4px, rgba(251,191,36,0.88) 4px 8px)',
        }}
      />
      {/* Cute foil badge bottom-right edge */}
      <div
        className="pointer-events-none absolute bottom-[22mm] right-[3mm] z-[34] rotate-[10deg] rounded-full bg-[#facc15] border-2 border-[#141210] w-[12mm] h-[12mm] flex flex-col items-center justify-center shadow-md leading-none"
      >
        <span className="font-anton text-[7px] text-[#141210] tracking-tight">NO</span>
        <span className="font-anton text-[7px] text-[#9f1239] tracking-tight">FILTER</span>
      </div>

      {/* DIAGONAL 35MM FILMSTRIP CUTTING ACROSS THE CENTER */}
      <div
        className="absolute left-[-16mm] right-[-16mm] top-[104mm] h-[64mm] bg-[#0e0d0c] z-[18] shadow-[0_14px_30px_rgba(0,0,0,0.65)] flex flex-col justify-between py-[2.8mm] px-[10mm] border-y border-white/10"
        style={{ transform: 'rotate(-8.5deg)' }}
      >
        <div className="flex items-center justify-around px-2 shrink-0">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i} className="w-[4.5mm] h-[3.2mm] bg-[#2a2826] rounded-[1px]" />
          ))}
        </div>

        <div className="flex-1 min-h-0 grid grid-cols-3 gap-[4mm] px-[4mm] py-[2.4mm]">
          {[3, 5, 6].map((slotIdx, i) => {
            const item = s(slotIdx)
            return (
              <div key={item.id} className="relative flex flex-col min-h-0">
                <PhotoSlot
                  src={item.src}
                  alt={item.caption}
                  objectPosition={item.pos}
                  label={`Memories Film · ${i + 1}`}
                  onUpload={(url) => onUpdateSlot(item.id, url)}
                  className="w-full flex-1 min-h-0 bg-stone-900 border border-white/10"
                />
                <span className="font-mono-zine text-[5.5px] tracking-[0.2em] text-amber-200/80 text-right pt-0.5 leading-none">
                  1{i + 2} · 11A
                </span>
              </div>
            )
          })}
        </div>

        <div className="flex items-center justify-around px-2 shrink-0">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i} className="w-[4.5mm] h-[3.2mm] bg-[#2a2826] rounded-[1px]" />
          ))}
        </div>
      </div>

      {/* LOWER SCRAPBOOK LAYER (CLEAN CAPTION-FREE POLAROIDS) */}
      {renderPolaroid(8, 'top-[164mm] left-[5mm] w-[58mm] h-[50mm] z-[21]', '-7deg', 'mask')}
      {/* Extra floating right polaroid pushed slightly higher so it never covers the hero cutout heads */}
      {renderPolaroid(10, 'top-[152mm] right-[6mm] w-[52mm] h-[44mm] z-[21]', '8deg', 'pin')}

      {/* HUGE BOTTOM HERO PHOTO WITH THICK WHITE STICKER BORDER */}
      <div
        className="absolute right-[7mm] bottom-[15mm] w-[144mm] h-[98mm] z-[25] bg-[#faf7f2] p-[3mm] pb-[3.5mm] shadow-[0_14px_34px_rgba(0,0,0,0.65)]"
        style={{
          transform: 'rotate(1.6deg)',
          clipPath:
            'polygon(1% 3%, 10% 0.5%, 22% 2%, 36% 0.3%, 50% 1.8%, 64% 0.2%, 80% 1.6%, 94% 0.4%, 99% 2.5%, 99.6% 24%, 98.8% 52%, 99.6% 80%, 98.8% 97%, 86% 99.2%, 68% 98%, 50% 99.6%, 32% 98.2%, 14% 99.4%, 1.2% 97.6%, 0.4% 72%, 1.4% 44%, 0.3% 18%)',
        }}
      >
        <PhotoSlot
          src={s(7).src}
          alt={s(7).caption}
          objectPosition={s(7).pos}
          label="Memories Hero Photo"
          onUpload={(url) => onUpdateSlot(s(7).id, url)}
          className="w-full h-full bg-stone-900"
        />
      </div>

      {/* Bottom-left overlapping Polaroid (clean, no caption) */}
      {renderPolaroid(9, 'bottom-[24mm] left-[6mm] w-[62mm] h-[50mm] z-[28]', '5deg', 'teal')}

      {/* Extra pastel washi tape tucked safely on the bottom-right corner frame edge (never over faces!) */}
      <div
        className="pointer-events-none absolute bottom-[12mm] right-[2mm] w-[18mm] h-[4.4mm] -rotate-[22deg] z-[33] shadow-sm"
        style={{
          backgroundColor: 'rgba(250, 204, 21, 0.9)',
          backgroundImage: 'radial-gradient(rgba(159,18,57,0.45) 1.2px, transparent 1.4px)',
          backgroundSize: '5px 5px',
        }}
      />

      {/* COLORFUL HAND-DRAWN SVG DOODLES & STICKERS (in open dark margins — zero covered faces!) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-[32]"
        viewBox="0 0 794 1123"
        fill="none"
      >
        {/* Pink-outlined white 4-point sparkle between top Polaroids & title */}
        <path
          d="M394 148 l10 30 l28 10 l-28 10 l-10 30 l-10 -30 l-28 -10 l28 -10 Z"
          fill="#fdfaf3"
          stroke="#ec4899"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Paper airplane + dashed flight trail top-right */}
        <path d="M402 48 Q455 18 486 48" stroke="#fef08a" strokeWidth="2.5" strokeDasharray="5 5" />
        <path d="M488 46 l-18 0 l5 6 l-1 8 Z" fill="#fef08a" stroke="#141210" strokeWidth="1.5" />

        {/* Yellow smiley sticker tucked near top-right masthead */}
        <g transform="translate(744, 152) rotate(-14)">
          <circle cx="0" cy="0" r="18" fill="#facc15" stroke="#141210" strokeWidth="3" />
          <circle cx="-6" cy="-5" r="2.5" fill="#141210" />
          <circle cx="6" cy="-5" r="2.5" fill="#141210" />
          <path d="M-8 4 Q0 12 8 4" stroke="#141210" strokeWidth="2.8" strokeLinecap="round" />
        </g>

        {/* White outline stars over filmstrip */}
        <path
          d="M474 440 l6 16 l16 2 l-12 10 l3 16 l-13 -8 l-13 8 l3 -16 l-12 -10 l16 -2 Z"
          stroke="#ffffff"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M522 486 l4 11 l11 1 l-8 7 l2 11 l-9 -5 l-9 5 l2 -11 l-8 -7 l11 -1 Z"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Cute colorful heart trio tucked cleanly into open dark charcoal space */}
        <path
          d="M270 606 c-6 -8 -16 -2 -12 7 c3 6 12 12 12 12 s9 -6 12 -12 c4 -9 -6 -15 -12 -7 Z"
          stroke="#38bdf8"
          strokeWidth="3.8"
        />
        <path
          d="M306 594 c-6 -8 -15 -2 -11 6 c2 5 11 11 11 11 s9 -6 11 -11 c4 -8 -5 -14 -11 -6 Z"
          stroke="#facc15"
          strokeWidth="3.8"
        />
        <path
          d="M294 632 c-6 -8 -15 -2 -11 6 c2 5 11 11 11 11 s9 -6 11 -11 c4 -8 -5 -14 -11 -6 Z"
          stroke="#ec4899"
          strokeWidth="3.8"
        />

        {/* Playful pastel crown/squiggle above bottom hero */}
        <path
          d="M366 644 c-10 -20 10 -32 22 -12 c10 -22 30 -16 32 4 c12 -18 32 -10 30 10"
          stroke="#f472b6"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Cute daisy flower sticker on bottom-left margin above Polaroid */}
        <g transform="translate(30, 818)">
          <circle cx="0" cy="-11" r="7" fill="#fdfaf3" />
          <circle cx="10" cy="-3" r="7" fill="#fdfaf3" />
          <circle cx="6" cy="9" r="7" fill="#fdfaf3" />
          <circle cx="-6" cy="9" r="7" fill="#fdfaf3" />
          <circle cx="-10" cy="-3" r="7" fill="#fdfaf3" />
          <circle cx="0" cy="0" r="6.5" fill="#facc15" />
        </g>

        {/* Music notes doodle right margin */}
        <g transform="translate(756, 622) rotate(12)" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round">
          <path d="M0 16 V0 L14 -4 V12" />
          <circle cx="-4" cy="17" r="4" fill="#38bdf8" />
          <circle cx="10" cy="13" r="4" fill="#38bdf8" />
        </g>

        {/* Yellow mini sparkles placed cleanly in open dark space above top-right of hero cutout */}
        <path d="M512 630 l4 11 l11 4 l-11 4 l-4 11 l-4 -11 l-11 -4 l11 -4 Z" fill="#facc15" />
        <path d="M548 616 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3 Z" fill="#facc15" />
        <path d="M482 1030 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3 Z" fill="#f472b6" />

        {/* Cute rainbow arc sticker in far-right open dark space */}
        <g transform="translate(744, 240) rotate(14)">
          <path d="M-22 8 A22 22 0 0 1 22 8" stroke="#f43f5e" strokeWidth="4" strokeLinecap="round" />
          <path d="M-16 8 A16 16 0 0 1 16 8" stroke="#facc15" strokeWidth="4" strokeLinecap="round" />
          <path d="M-10 8 A10 10 0 0 1 10 8" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Purple lightning bolt left open pocket */}
        <path d="M36 426 l-8 16 h7 l-5 14 l13 -18 h-7 l7 -12 Z" fill="#c084fc" />

        {/* Colorful mini confetti dots tucked into dark margins */}
        <circle cx="766" cy="400" r="3.5" fill="#facc15" />
        <circle cx="754" cy="422" r="2.5" fill="#ec4899" />
        <circle cx="774" cy="442" r="3" fill="#38bdf8" />
        <circle cx="24" cy="542" r="3" fill="#facc15" />
        <circle cx="42" cy="562" r="2.5" fill="#f43f5e" />

        {/* Cute sunglasses doodle top-right edge */}
        <g transform="translate(746, 360) rotate(-18)" stroke="#ffffff" strokeWidth="2.4" fill="rgba(244,114,182,0.5)">
          <rect x="-18" y="-6" width="14" height="11" rx="4" />
          <rect x="4" y="-6" width="14" height="11" rx="4" />
          <path d="M-4 -2 H4" fill="none" />
        </g>

        {/* White wavy zig-zag tucked cleanly in the outer right dark margin */}
        <path
          d="M780 860 l-10 -12 l10 -12 l-10 -12 l10 -12"
          stroke="#ffffff"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Hand-drawn dry-brush swoosh arcs bottom-left */}
        <path
          d="M170 1070 Q218 935 360 1020"
          stroke="#f8f5ef"
          strokeWidth="8"
          strokeDasharray="12 5"
          strokeLinecap="round"
          opacity="0.82"
        />
        <path
          d="M196 1084 Q242 968 352 1044"
          stroke="#f8f5ef"
          strokeWidth="5"
          strokeDasharray="8 6"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>

      {/* Retro green vintage camera sticker (bottom-left) */}
      <div className="pointer-events-none absolute bottom-[5mm] left-[5mm] z-[34] -rotate-[4deg] drop-shadow-[0_8px_16px_rgba(0,0,0,0.55)]">
        <svg width="96" height="66" viewBox="0 0 120 84" fill="none">
          <rect x="6" y="18" width="108" height="60" rx="8" fill="#14532d" stroke="#d6d3d1" strokeWidth="3.5" />
          <rect x="6" y="18" width="108" height="17" rx="6" fill="#d6d3d1" />
          <rect x="20" y="9" width="22" height="10" rx="2" fill="#292524" />
          <circle cx="62" cy="52" r="20" fill="#78716c" stroke="#f4efe6" strokeWidth="3.5" />
          <circle cx="62" cy="52" r="11" fill="#141210" />
          <circle cx="57" cy="47" r="3" fill="#f4efe6" opacity="0.85" />
          <circle cx="96" cy="46" r="5" fill="#141210" />
        </svg>
      </div>

      {/* Halftone B&W retro camera sticker (bottom-right) */}
      <div className="pointer-events-none absolute bottom-[6mm] right-[16mm] z-[34] rotate-[5deg] drop-shadow-[0_8px_16px_rgba(0,0,0,0.55)]">
        <svg width="88" height="60" viewBox="0 0 120 84" fill="none">
          <rect x="6" y="18" width="108" height="60" rx="7" fill="#252322" stroke="#f5f2eb" strokeWidth="3.5" />
          <rect x="18" y="9" width="24" height="9" rx="2" fill="#f5f2eb" />
          <circle cx="60" cy="48" r="20" fill="#44403c" stroke="#f5f2eb" strokeWidth="3.5" />
          <circle cx="60" cy="48" r="11" fill="#0c0a09" stroke="#a8a29e" strokeWidth="2" />
          <rect x="88" y="26" width="16" height="9" rx="2" fill="#f5f2eb" />
        </svg>
      </div>

      {/* Torn masking-tape "explore" pill */}
      <div className="torn-strip absolute bottom-[9mm] left-[36mm] z-[36] bg-[#efe9da] text-[#141210] px-4 py-1 -rotate-[4deg] shadow-md">
        <span className="font-caveat font-bold text-[19px] leading-none">explore</span>
      </div>

      {/* Readable handwritten caption pill cleanly in the open dark pocket under the title — NEVER covering faces! */}
      <div className="absolute top-[148mm] left-[36mm] z-[34] -rotate-[2deg]">
        <div className="bg-[#fdfaf3]/94 text-[#141210] px-2.5 py-0.5 shadow-md border border-[#141210]/20 torn-strip">
          <EditableText
            value={page3.subtitle}
            onChange={(v) => onUpdatePage3('subtitle', v)}
            className="font-caveat font-bold text-[12.5px] leading-none whitespace-nowrap"
          />
        </div>
      </div>

      {/* Compact page footer */}
      <footer className="absolute bottom-[3.2mm] inset-x-[8mm] z-[36] flex items-center justify-between text-[6.5px] font-mono-zine tracking-[0.18em] text-amber-100 bg-[#141210]/85 px-2.5 py-0.5 rounded-sm">
        <EditableText
          value={page3.handwrittenFooter}
          onChange={(v) => onUpdatePage3('handwrittenFooter', v)}
          className="font-caveat font-bold text-[12px] tracking-normal text-amber-200 leading-none"
        />
        <span className="font-bold shrink-0">PAGE 03 OF 04</span>
      </footer>
    </section>
  )
}
