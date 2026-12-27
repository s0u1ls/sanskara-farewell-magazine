import PhotoSlot from './PhotoSlot'
import EditableText from './EditableText'

/**
 * Page 2 — Inside Left: "BACK TO CHILDHOOD"
 * High-contrast B&W dynamic scrapbook collage with clean caption-free Polaroids,
 * diagonal 35mm filmstrip, white-outlined bottom hero cutout, tape, stamps, and stickers.
 * Automatically applies `grayscale contrast-125` to every uploaded photo.
 */
export default function Page2Childhood({ page2, onUpdatePage2, onUpdateSlot }) {
  const s = (idx) => page2.slots[idx]

  const renderPolaroid = (idx, className = '', tilt = '0deg', tape = 'none') => {
    const item = s(idx)
    return (
      <div
        className={`absolute bg-[#faf8f4] p-[2mm] pb-[5.2mm] shadow-[0_8px_22px_rgba(0,0,0,0.34)] border border-[#141210]/15 flex flex-col ${className}`}
        style={{ transform: `rotate(${tilt})` }}
      >
        {tape === 'top' && (
          <div className="masking-tape absolute -top-[2mm] left-1/2 -translate-x-1/2 w-[16mm] h-[4mm] -rotate-[3deg] z-20" />
        )}
        {tape === 'corner' && (
          <div
            className="absolute -top-[1.8mm] -right-[2.5mm] w-[14mm] h-[3.8mm] rotate-[28deg] z-20 shadow-sm"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, #1f1d1a 0 4px, #f4efe6 4px 8px)',
              opacity: 0.78,
            }}
          />
        )}
        {tape === 'washi' && (
          <div
            className="absolute -top-[1.8mm] -left-[2.5mm] w-[15mm] h-[4mm] -rotate-[26deg] z-20 shadow-sm"
            style={{
              background: 'rgba(218, 206, 180, 0.88)',
              borderLeft: '1px dashed rgba(80,70,50,0.3)',
              borderRight: '1px dashed rgba(80,70,50,0.3)',
            }}
          />
        )}
        <PhotoSlot
          src={item.src}
          alt={item.caption}
          objectPosition={item.pos}
          label={`Childhood · photo ${idx + 1}`}
          imgClassName="grayscale contrast-125"
          onUpload={(url) => onUpdateSlot(item.id, url)}
          className="w-full flex-1 min-h-0 bg-[#1c1917]"
        />
      </div>
    )
  }

  return (
    <section
      className="magazine-page archive-paper-bg relative overflow-hidden select-none"
      aria-label="Page 2 Back to Childhood Scrapbook Collage"
    >
      {/* Heavy textured paper grain & soft halftone corner */}
      <div className="grain-overlay absolute inset-0 z-0 opacity-32" />
      <div
        className="halftone-dots absolute inset-y-0 left-0 w-[34mm] opacity-18 pointer-events-none z-0"
        style={{
          maskImage: 'linear-gradient(to right, black 10%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, black 10%, transparent 100%)',
        }}
      />
      {/* Soft top-right grid paper swatch peeking under masthead */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-[76mm] h-[52mm] opacity-30 z-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(20,18,16,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,18,16,0.18) 1px, transparent 1px)',
          backgroundSize: '8px 8px',
        }}
      />

      {/* TOP-RIGHT: Bold tilted cut-paper masthead ("BACK TO" + "CHILDHOOD") */}
      <div className="absolute top-[7mm] right-[8mm] z-30 flex flex-col items-end pointer-events-auto">
        <EditableText
          value={page2.kicker}
          onChange={(v) => onUpdatePage2('kicker', v)}
          className="font-mono-zine text-[6.8px] font-bold tracking-[0.22em] text-[#1f1d1a] uppercase bg-white/80 px-2 py-0.5 mb-1.5 border border-[#141210]/20"
        />
        <div className="relative flex flex-col items-end leading-[0.84]">
          <div className="torn-strip bg-[#141210] text-[#f4efe6] px-3 py-1 -rotate-[2deg] shadow-md mb-1">
            <EditableText
              value={page2.title}
              onChange={(v) => onUpdatePage2('title', v)}
              className="font-anton text-[24px] tracking-[0.08em] uppercase leading-none"
            />
          </div>
          <div className="torn-card bg-[#e7e0d2] border-[2px] border-[#141210] px-5 py-1.5 rotate-[2deg] shadow-[4px_6px_0_rgba(20,18,16,0.9)]">
            <EditableText
              value={page2.titleAccent}
              onChange={(v) => onUpdatePage2('titleAccent', v)}
              className="font-bodoni italic font-black text-[38px] leading-[0.86] text-[#141210] tracking-[-0.02em]"
            />
          </div>
        </div>
      </div>

      {/* Vintage perforated postage stamp sticker top-center */}
      <div
        className="pointer-events-none absolute top-[12mm] left-[72mm] z-[29] -rotate-[8deg] bg-[#faf7f0] p-[2px] shadow-md"
        style={{
          border: '2px dashed #141210',
        }}
      >
        <div className="border border-[#141210] px-2 py-1 text-center leading-tight">
          <div className="font-mono-zine text-[5.5px] tracking-[0.22em] uppercase text-[#57534e]">
            ARCHIVE
          </div>
          <div className="font-anton text-[12px] tracking-[0.06em] text-[#141210]">
            OLD
          </div>
          <div className="font-playfair italic font-bold text-[10px] text-[#141210] leading-none">
            gold ★
          </div>
        </div>
      </div>

      {/* TOP-RIGHT RECTANGULAR PHOTO PEEKING UNDER MASTHEAD */}
      <div
        className="absolute top-[40mm] right-[7mm] w-[86mm] h-[58mm] z-10 bg-[#faf8f4] p-[2mm] shadow-[0_8px_20px_rgba(0,0,0,0.28)] border border-[#141210]/20"
        style={{ transform: 'rotate(1.8deg)' }}
      >
        <div className="masking-tape absolute -top-[2.2mm] right-[12mm] w-[18mm] h-[4.5mm] rotate-[6deg] z-20" />
        {/* Tiny pushpin circle */}
        <div className="w-[4.5mm] h-[4.5mm] rounded-full bg-[#141210] border-2 border-[#f4efe6] shadow absolute -top-[2mm] left-[10mm] z-20" />
        <PhotoSlot
          src={s(4).src}
          alt={s(4).caption}
          objectPosition={s(4).pos}
          label="Childhood · group shot"
          imgClassName="grayscale contrast-125"
          onUpload={(url) => onUpdateSlot(s(4).id, url)}
          className="w-full h-full bg-[#1c1917]"
        />
        <span className="absolute bottom-[2.5mm] right-[3mm] bg-[#141210]/80 text-[#f4efe6] font-mono-zine text-[6.5px] tracking-[0.18em] px-1.5 py-0.5 uppercase">
          {page2.stampTop} → {page2.stampBottom}
        </span>
      </div>

      {/* TOP-LEFT CASCADING STACK OF 3 TILTED POLAROIDS (CLEAN, NO CAPTIONS) */}
      {renderPolaroid(0, 'top-[5mm] left-[6mm] w-[62mm] h-[54mm] z-20', '-9deg', 'corner')}
      {renderPolaroid(1, 'top-[32mm] left-[22mm] w-[68mm] h-[56mm] z-[24]', '-3deg', 'top')}
      {renderPolaroid(2, 'top-[62mm] left-[4mm] w-[72mm] h-[56mm] z-[26]', '4deg', 'washi')}

      {/* Paperclip SVG clinging to top-left Polaroid */}
      <svg
        className="pointer-events-none absolute top-[2mm] left-[14mm] z-[33] -rotate-[18deg] drop-shadow"
        width="22"
        height="48"
        viewBox="0 0 24 52"
        fill="none"
      >
        <path
          d="M17 14 V38 C17 44 12 48 8 48 C4 48 2 44 2 38 V10 C2 5 6 2 11 2 C16 2 20 6 20 11 V36 C20 39 17 42 14 42 C11 42 9 39 9 36 V14"
          stroke="#1f1d1a"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>

      {/* Torn label sticker: "CORE MEMORY" */}
      <div className="torn-strip absolute top-[95mm] right-[9mm] z-[29] bg-[#141210] text-[#f4efe6] px-2.5 py-0.5 -rotate-[3deg] shadow">
        <span className="font-mono-zine text-[7px] font-bold tracking-[0.2em] uppercase">
          ★ CORE MEMORY ★
        </span>
      </div>

      {/* DIAGONAL 35MM FILMSTRIP CUTTING ACROSS THE CENTER */}
      <div
        className="absolute left-[-16mm] right-[-16mm] top-[104mm] h-[64mm] bg-[#141210] z-[18] shadow-[0_12px_28px_rgba(0,0,0,0.45)] flex flex-col justify-between py-[2.8mm] px-[10mm]"
        style={{ transform: 'rotate(8.5deg)' }}
      >
        <div className="flex items-center justify-around px-2 shrink-0">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i} className="w-[4.5mm] h-[3.2mm] bg-[#ece7de] rounded-[1px]" />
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
                  label={`Childhood Film · ${i + 1}`}
                  imgClassName="grayscale contrast-125"
                  onUpload={(url) => onUpdateSlot(item.id, url)}
                  className="w-full flex-1 min-h-0 bg-stone-900 border border-white/10"
                />
                <span className="font-mono-zine text-[5.5px] tracking-[0.2em] text-amber-100/75 text-right pt-0.5 leading-none">
                  1{i + 1}A · KODAK 400
                </span>
              </div>
            )
          })}
        </div>

        <div className="flex items-center justify-around px-2 shrink-0">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i} className="w-[4.5mm] h-[3.2mm] bg-[#ece7de] rounded-[1px]" />
          ))}
        </div>
      </div>

      {/* LOWER LAYER: CLEAN CAPTION-FREE POLAROIDS + BIG WHITE-OUTLINED HERO */}
      {renderPolaroid(8, 'top-[164mm] right-[6mm] w-[58mm] h-[52mm] z-[21]', '8deg', 'corner')}
      {renderPolaroid(10, 'top-[168mm] left-[5mm] w-[52mm] h-[44mm] z-[22]', '-7deg', 'washi')}

      <div
        className="absolute left-[8mm] bottom-[15mm] w-[144mm] h-[98mm] z-[25] bg-[#faf8f4] p-[3mm] pb-[3.5mm] shadow-[0_14px_32px_rgba(0,0,0,0.42)]"
        style={{
          transform: 'rotate(-1.8deg)',
          clipPath:
            'polygon(1% 3%, 8% 0.5%, 20% 2%, 34% 0.3%, 48% 1.8%, 62% 0.2%, 78% 1.6%, 92% 0.4%, 99% 2.5%, 99.6% 24%, 98.8% 52%, 99.6% 80%, 98.8% 97%, 86% 99.2%, 68% 98%, 50% 99.6%, 32% 98.2%, 14% 99.4%, 1.2% 97.6%, 0.4% 72%, 1.4% 44%, 0.3% 18%)',
        }}
      >
        <PhotoSlot
          src={s(7).src}
          alt={s(7).caption}
          objectPosition={s(7).pos}
          label="Childhood Hero Photo"
          imgClassName="grayscale contrast-125"
          onUpload={(url) => onUpdateSlot(s(7).id, url)}
          className="w-full h-full bg-[#1c1917]"
        />
      </div>

      {/* Bottom-right square accent Polaroid (clean, no caption) */}
      {renderPolaroid(9, 'bottom-[24mm] right-[6mm] w-[62mm] h-[50mm] z-[28]', '-5deg', 'top')}

      {/* Small torn "forever young" sticker overlapping lower-left border */}
      <div className="torn-strip absolute top-[186mm] left-[2mm] z-[34] bg-[#f4efe6] border border-[#141210] px-2.5 py-0.5 rotate-[6deg] shadow">
        <span className="font-caveat font-bold text-[14px] leading-none text-[#141210]">
          forever young
        </span>
      </div>

      {/* Small checkered washi tape on bottom-left corner of hero cutout */}
      <div
        className="pointer-events-none absolute bottom-[106mm] left-[40mm] w-[22mm] h-[5mm] -rotate-[12deg] z-[33] shadow-sm"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #1f1d1a 0 5px, #f4efe6 5px 10px)',
          opacity: 0.78,
        }}
      />

      {/* EXTRA B&W ARCHIVE STICKERS FILLING OPEN POCKETS */}
      {/* Mid-right open pocket: vintage REWIND cassette sticker */}
      <div className="pointer-events-none absolute top-[156mm] right-[4mm] z-[33] rotate-[4deg] bg-[#141210] text-[#f4efe6] px-2.5 py-1 shadow-md border border-white/25">
        <div className="flex items-center gap-1.5 font-mono-zine text-[6.6px] font-bold tracking-[0.18em]">
          <span>◀◀</span>
          <span>REWIND</span>
        </div>
      </div>

      {/* Top-center pocket below OLD gold stamp: MEMORY BANK ink badge */}
      <div
        className="pointer-events-none absolute top-[31mm] left-[86mm] z-[30] rotate-[4deg] border border-dashed border-[#141210] bg-[#faf7f0]/90 px-2 py-0.5 font-mono-zine text-[5.8px] font-bold tracking-[0.18em] text-[#141210] uppercase"
      >
        100% NOSTALGIA
      </div>

      {/* Bottom-right open corner date stamp */}
      <div
        className="pointer-events-none absolute bottom-[19mm] right-[4mm] z-[34] -rotate-[7deg] border-2 border-double border-[#141210] bg-[#f4efe6]/90 px-2 py-0.5 font-oswald text-[8.5px] font-bold tracking-[0.14em] text-[#141210] uppercase"
      >
        ’25–’27
      </div>

      {/* Checkered washi tab peeking off mid-right photo edge */}
      <div
        className="pointer-events-none absolute top-[116mm] right-[2mm] w-[14mm] h-[4mm] rotate-[86deg] z-[31] opacity-80 shadow-sm"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #1f1d1a 0 4px, #f4efe6 4px 8px)',
        }}
      />

      {/* HAND-DRAWN SVG DOODLES & STICKERS (tucked cleanly into open margins) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-[32]"
        viewBox="0 0 794 1123"
        fill="none"
      >
        {/* 4-point crisp star between top Polaroids & masthead */}
        <path
          d="M368 158 l8 26 l26 8 l-26 8 l-8 26 l-8 -26 l-26 -8 l26 -8 Z"
          fill="#f4efe6"
          stroke="#141210"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Tiny side sparkle */}
        <path
          d="M402 128 l4 12 l12 4 l-12 4 l-4 12 l-4 -12 l-12 -4 l12 -4 Z"
          fill="#141210"
        />
        {/* Hand-drawn dashed curved arrow pointing down to filmstrip */}
        <path
          d="M420 220 Q435 280 412 340"
          stroke="#141210"
          strokeWidth="2.5"
          strokeDasharray="6 5"
          strokeLinecap="round"
        />
        <path d="M406 330 l6 12 l10 -7" stroke="#141210" strokeWidth="2.5" strokeLinecap="round" />

        {/* Cute B&W smiley sticker near top-right corner */}
        <g transform="translate(724, 166) rotate(12)">
          <circle cx="0" cy="0" r="18" fill="#f4efe6" stroke="#141210" strokeWidth="3" />
          <circle cx="-6" cy="-5" r="2.5" fill="#141210" />
          <circle cx="6" cy="-5" r="2.5" fill="#141210" />
          <path d="M-8 4 Q0 12 8 4" stroke="#141210" strokeWidth="2.8" strokeLinecap="round" />
        </g>

        {/* Lightning bolt doodle top-left pocket */}
        <path
          d="M342 292 l-10 18 h9 l-6 16 l16 -20 h-9 l8 -14 Z"
          fill="#141210"
        />

        {/* Outline stars tucked cleanly into dark filmstrip top sprocket border (off faces!) */}
        <path
          d="M726 392 l6 14 l15 2 l-11 9 l3 15 l-13 -8 l-13 8 l3 -15 l-11 -9 l15 -2 Z"
          stroke="#141210"
          strokeWidth="2.5"
          fill="#f4efe6"
          strokeLinejoin="round"
        />
        <path
          d="M452 384 l4 10 l11 1 l-8 7 l2 11 l-9 -6 l-9 6 l2 -11 l-8 -7 l11 -1 Z"
          stroke="#141210"
          strokeWidth="2.2"
          fill="#f4efe6"
          strokeLinejoin="round"
        />
        {/* Small music note doodle left margin */}
        <g transform="translate(26, 616) rotate(-10)" stroke="#141210" strokeWidth="3" strokeLinecap="round">
          <path d="M0 16 V0 L14 -4 V12" />
          <circle cx="-4" cy="17" r="4" fill="#141210" />
          <circle cx="10" cy="13" r="4" fill="#141210" />
        </g>
        {/* Wavy zig-zag near bottom-left */}
        <path
          d="M28 898 l14 -18 l12 18 l14 -18 l12 18 l14 -18"
          stroke="#141210"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Small heart outline cluster */}
        <path
          d="M726 792 c-7 -10 -18 -2 -14 8 c3 7 14 14 14 14 s11 -7 14 -14 c4 -10 -7 -18 -14 -8 Z"
          stroke="#141210"
          strokeWidth="3"
          fill="#f4efe6"
        />
        {/* Extra mini sparkle stars & dot confetti */}
        <path d="M294 980 l4 11 l11 4 l-11 4 l-4 11 l-4 -11 l-11 -4 l11 -4 Z" fill="#141210" />
        <path d="M510 1030 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3 Z" fill="#141210" />
        <path d="M402 640 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3 Z" fill="#141210" opacity="0.85" />
        <circle cx="384" cy="616" r="3" fill="#141210" />
        <circle cx="424" cy="662" r="2.5" fill="#141210" />
        {/* Tiny crescent moon sticker */}
        <path
          d="M36 410 A12 12 0 1 0 50 426 A9 9 0 1 1 36 410 Z"
          fill="#f4efe6"
          stroke="#141210"
          strokeWidth="2.5"
        />
        {/* Subtle cross marks */}
        <path d="M768 620 v10 M763 625 h10" stroke="#141210" strokeWidth="2.4" />
        <path d="M36 820 l8 8 M44 820 l-8 8" stroke="#141210" strokeWidth="2.4" />
      </svg>

      {/* Vintage retro B&W camera badge bottom-right */}
      <div className="pointer-events-none absolute bottom-[6mm] right-[18mm] z-[34] rotate-[6deg] drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)]">
        <svg width="96" height="66" viewBox="0 0 120 84" fill="none">
          <rect x="6" y="18" width="108" height="60" rx="8" fill="#1c1917" stroke="#f4efe6" strokeWidth="4" />
          <rect x="20" y="9" width="26" height="10" rx="2" fill="#1c1917" stroke="#f4efe6" strokeWidth="3" />
          <rect x="78" y="12" width="18" height="7" rx="1.5" fill="#d6d3d1" />
          <circle cx="60" cy="48" r="21" fill="#3a352f" stroke="#f4efe6" strokeWidth="4" />
          <circle cx="60" cy="48" r="12" fill="#141210" stroke="#a8a29e" strokeWidth="2.5" />
          <circle cx="55" cy="43" r="3" fill="#f4efe6" opacity="0.8" />
          <rect x="90" y="27" width="14" height="9" rx="2" fill="#f4efe6" />
        </svg>
      </div>

      {/* Handwritten torn note badge */}
      <div className="torn-strip absolute bottom-[10mm] left-[16mm] z-[35] bg-[#e7dfd0] border border-[#141210]/60 px-3 py-1 -rotate-[4deg] shadow">
        <span className="font-caveat font-bold text-[17px] leading-none text-[#141210]">
          {page2.handwrittenNote}
        </span>
      </div>

      {/* Compact page number + footer */}
      <footer className="absolute bottom-[3.5mm] inset-x-[8mm] z-[36] flex items-center justify-between gap-4 text-[6.5px] font-mono-zine tracking-[0.16em] text-[#292524] bg-[#ece7de]/90 px-2.5 py-0.5 rounded-sm">
        <EditableText
          value={page2.footerCaption}
          onChange={(v) => onUpdatePage2('footerCaption', v)}
          className="leading-tight"
        />
        <span className="font-bold shrink-0">PAGE 02 OF 04</span>
      </footer>
    </section>
  )
}
