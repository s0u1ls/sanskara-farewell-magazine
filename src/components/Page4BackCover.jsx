import PhotoSlot from './PhotoSlot'
import EditableText from './EditableText'

/**
 * Page 4 — Back Cover: Informal Scrapbook Edition
 * Matches Pages 2 & 3 seamlessly: textured paper ground, jagged marker masthead,
 * no formal top banner or school logo, patterned washi tapes, paperclip, postage stamp,
 * stickers, doodles, and two big warm taped-in letter cards with Polaroids.
 * Swaps cleanly between Commerce Edition (Vidhya Mam & Aprana Mam) and Science Edition.
 */
export default function Page4BackCover({
  data,
  edition,
  onUpdateTeacherCard,
  onUpdateEdition,
}) {
  return (
    <section
      className="magazine-page archive-paper-bg relative flex flex-col p-[8.5mm] select-none overflow-hidden"
      aria-label="Page 4 Informal Scrapbook Teacher Letters"
    >
      {/* Paper grain & subtle graph-paper swatches peeking behind cards */}
      <div className="grain-overlay absolute inset-0 z-0 opacity-28" />
      <div
        className="pointer-events-none absolute top-0 left-0 w-[86mm] h-[54mm] opacity-28 z-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(20,18,16,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,18,16,0.16) 1px, transparent 1px)',
          backgroundSize: '8px 8px',
        }}
      />
      <div
        className="halftone-dots absolute bottom-0 right-0 w-[56mm] h-[48mm] opacity-18 pointer-events-none z-0"
        style={{
          maskImage: 'radial-gradient(circle at bottom right, black 20%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(circle at bottom right, black 20%, transparent 100%)',
        }}
      />

      {/* HAND-DRAWN SVG DOODLES & STICKERS (in open margins — zero overlap with text!) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-[25]"
        viewBox="0 0 794 1123"
        fill="none"
      >
        {/* Paper airplane + dashed trail top-right */}
        <path d="M555 48 Q620 18 666 56" stroke="#141210" strokeWidth="2.4" strokeDasharray="6 5" />
        <path d="M670 58 l-19 -2 l6 6 l-1 8 Z" fill="#facc15" stroke="#141210" strokeWidth="1.8" />

        {/* Sparkle star top-left */}
        <path
          d="M44 58 l6 16 l16 6 l-16 6 l-6 16 l-6 -16 l-16 -6 l16 -6 Z"
          fill="#fdfaf3"
          stroke="#ec4899"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Yellow smiley sticker near top-right */}
        <g transform="translate(734, 72) rotate(12)">
          <circle cx="0" cy="0" r="17" fill="#facc15" stroke="#141210" strokeWidth="2.8" />
          <circle cx="-5.5" cy="-4.5" r="2.3" fill="#141210" />
          <circle cx="5.5" cy="-4.5" r="2.3" fill="#141210" />
          <path d="M-7 4 Q0 11 7 4" stroke="#141210" strokeWidth="2.6" strokeLinecap="round" />
        </g>

        {/* Heart doodle left margin between cards */}
        <path
          d="M20 510 c-6 -8 -16 -2 -12 7 c3 6 12 12 12 12 s9 -6 12 -12 c4 -9 -6 -15 -12 -7 Z"
          fill="#f472b6"
          stroke="#141210"
          strokeWidth="2"
        />
        {/* Tiny blue sparkle right margin */}
        <path
          d="M772 520 l4 12 l12 4 l-12 4 l-4 12 l-4 -12 l-12 -4 l12 -4 Z"
          fill="#38bdf8"
        />

        {/* Daisy flower sticker bottom-left */}
        <g transform="translate(36, 1072)">
          <circle cx="0" cy="-9" r="5.5" fill="#fdfaf3" stroke="#141210" strokeWidth="1.2" />
          <circle cx="8" cy="-3" r="5.5" fill="#fdfaf3" stroke="#141210" strokeWidth="1.2" />
          <circle cx="5" cy="7" r="5.5" fill="#fdfaf3" stroke="#141210" strokeWidth="1.2" />
          <circle cx="-5" cy="7" r="5.5" fill="#fdfaf3" stroke="#141210" strokeWidth="1.2" />
          <circle cx="-8" cy="-3" r="5.5" fill="#fdfaf3" stroke="#141210" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="5" fill="#facc15" stroke="#141210" strokeWidth="1.2" />
        </g>

        {/* Mini music note bottom-right */}
        <g transform="translate(744, 1062) rotate(-10)" stroke="#141210" strokeWidth="2.6" strokeLinecap="round">
          <path d="M0 14 V0 L12 -3 V11" />
          <circle cx="-3" cy="15" r="3.4" fill="#141210" />
          <circle cx="9" cy="12" r="3.4" fill="#141210" />
        </g>

        {/* Cute star dots placed safely above footer line */}
        <path d="M510 1044 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3 Z" fill="#facc15" stroke="#141210" strokeWidth="1" />
      </svg>

      {/* Main informal scrapbook stack */}
      <div className="relative z-10 flex flex-col h-full justify-between">
        {/* INFORMAL SCRAPBOOK HEADING (no formal school bar or logo!) */}
        <header className="relative flex flex-col items-center justify-center pt-[2mm] pb-[3.5mm] shrink-0">
          {/* Small taped edition tag */}
          <div className="flex items-center gap-2 mb-1.5 -rotate-[1.5deg]">
            <span
              className="torn-strip px-2.5 py-0.5 text-[7.5px] font-mono-zine font-bold tracking-[0.2em] uppercase text-[#fdfaf3] shadow-sm"
              style={{ backgroundColor: edition.accentColor }}
            >
              {edition.shortBadge} · {data.academicYear}
            </span>
            <span className="font-caveat font-bold text-[15px] text-[#3a352f]">
              little notes we’ll keep forever
            </span>
          </div>

          {/* Jagged yellow-backed marker heading matching Page 3's "MEMORIES"! */}
          <div className="relative">
            <div
              className="px-6 py-1.5 -rotate-[1.2deg] shadow-[0_7px_16px_rgba(0,0,0,0.2)]"
              style={{
                backgroundColor: '#facc15',
                clipPath:
                  'polygon(1% 12%, 11% 0%, 24% 8%, 38% 0%, 52% 7%, 66% 0%, 80% 8%, 94% 1%, 100% 24%, 98% 72%, 100% 94%, 86% 100%, 70% 92%, 54% 100%, 38% 92%, 22% 100%, 8% 92%, 0% 82%, 1% 42%)',
              }}
            >
              <EditableText
                value={edition.teacherHeading}
                onChange={(v) => onUpdateEdition('teacherHeading', v)}
                className="font-marker text-[31px] leading-[0.95] tracking-[0.02em] text-[#141210]"
              />
            </div>
            {/* Decorative hand-drawn underline */}
            <svg className="w-[70%] h-[8px] mx-auto mt-1" viewBox="0 0 220 12" fill="none">
              <path
                d="M4 8 Q58 2 112 7 T216 5"
                stroke={edition.secondaryColor}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </header>

        {/* TWO INFORMAL TAPED-IN NOTEBOOK LETTER CARDS WITH CLEAN POLAROIDS */}
        <div className="flex-1 min-h-0 flex flex-col justify-between gap-[6.5mm] px-[1.5mm] py-[1mm]">
          {edition.teachers.map((teacher, idx) => {
            const photoOnLeft = idx === 0
            const isLong = (teacher.message || '').length > 520
            return (
              <article
                key={teacher.id}
                className={`relative lined-letter-bg border-[1.5px] border-[#141210]/45 shadow-[0_10px_24px_rgba(20,18,16,0.18)] px-[5.5mm] py-[4.6mm] flex flex-col justify-between min-h-0 ${
                  isLong ? 'flex-[1.34]' : 'flex-[0.96]'
                }`}
                style={{ transform: `rotate(${teacher.cardTilt})` }}
              >
                {/* Patterned washi tape holding top corners */}
                <div
                  className="absolute -top-[2.6mm] left-[16mm] w-[22mm] h-[5.2mm] -rotate-[5deg] shadow-sm z-20"
                  style={
                    idx === 0
                      ? {
                          backgroundImage:
                            'repeating-linear-gradient(45deg, rgba(15,118,110,0.88) 0 5px, rgba(45,212,191,0.88) 5px 10px)',
                        }
                      : {
                          backgroundColor: 'rgba(244, 63, 94, 0.85)',
                          backgroundImage:
                            'radial-gradient(rgba(255,255,255,0.55) 1.2px, transparent 1.4px)',
                          backgroundSize: '5px 5px',
                        }
                  }
                />
                <div
                  className="absolute -top-[2.6mm] right-[16mm] w-[20mm] h-[5mm] rotate-[5deg] shadow-sm z-20"
                  style={{
                    background: 'rgba(241, 229, 198, 0.92)',
                    borderLeft: '1px dashed rgba(120,100,65,0.32)',
                    borderRight: '1px dashed rgba(120,100,65,0.32)',
                  }}
                />

                {/* Cute paperclip on Card 1 */}
                {idx === 0 && (
                  <svg
                    className="pointer-events-none absolute -top-[4mm] right-[54mm] z-30 rotate-[8deg] drop-shadow"
                    width="18"
                    height="40"
                    viewBox="0 0 24 52"
                    fill="none"
                  >
                    <path
                      d="M17 14 V38 C17 44 12 48 8 48 C4 48 2 44 2 38 V10 C2 5 6 2 11 2 C16 2 20 6 20 11 V36 C20 39 17 42 14 42 C11 42 9 39 9 36 V14"
                      stroke="#1f1d1a"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                )}

                {/* Torn corner sticker pill */}
                <div
                  className="torn-strip absolute -bottom-[2.8mm] right-[6mm] px-2.5 py-0.5 rotate-[2.5deg] z-20 shadow-sm text-[#fdfaf3]"
                  style={{
                    backgroundColor: idx === 0 ? edition.accentColor : edition.secondaryColor,
                  }}
                >
                  <span className="font-caveat font-bold text-[13.5px] leading-none">
                    {idx === 0 ? 'forever grateful ♥' : 'best teachers ever ★'}
                  </span>
                </div>

                {/* Inner 2-column layout (alternating Polaroid side) */}
                <div
                  className={`flex-1 min-h-0 flex items-center gap-[5.5mm] ${
                    photoOnLeft ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  {/* Clean Polaroid Photo Slot (pushpin + masking tape!) */}
                  <div
                    className="relative bg-white p-[2.3mm] pb-[5.5mm] shadow-[0_10px_22px_rgba(0,0,0,0.26)] border border-[#141210]/12 w-[62mm] shrink-0"
                    style={{ transform: `rotate(${teacher.polaroidTilt})` }}
                  >
                    <div
                      className="w-[4.6mm] h-[4.6mm] rounded-full border-2 border-white shadow-md absolute -top-[2mm] left-1/2 -translate-x-1/2 z-20"
                      style={{
                        backgroundColor: idx === 0 ? '#ef4444' : '#0f766e',
                      }}
                    />
                    <PhotoSlot
                      src={teacher.photo}
                      alt={teacher.name}
                      objectPosition={teacher.photoPosition}
                      label={`${teacher.name} Polaroid`}
                      onUpload={(url) => onUpdateTeacherCard(idx, 'photo', url)}
                      className="w-full h-[46mm] bg-stone-900"
                    />
                    <div className="pt-[2mm] text-center">
                      <EditableText
                        value={teacher.polaroidCaption}
                        onChange={(v) => onUpdateTeacherCard(idx, 'polaroidCaption', v)}
                        className="font-caveat font-bold text-[13.5px] leading-none text-[#1f1d1a]"
                      />
                    </div>
                  </div>

                  {/* Letter Text Column (large, warm, super readable!) */}
                  <div className="flex-1 min-w-0 h-full flex flex-col justify-between py-0.5">
                    <div>
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <EditableText
                          value={teacher.name}
                          onChange={(v) => onUpdateTeacherCard(idx, 'name', v)}
                          className="font-playfair font-black text-[25px] leading-[1.06] text-[#141210]"
                        />
                        <span
                          className="inline-block px-2 py-[1.5px] rounded-full text-[6.6px] font-mono-zine font-bold tracking-[0.14em] uppercase text-[#fdfaf3]"
                          style={{
                            backgroundColor: idx === 0 ? edition.accentColor : edition.secondaryColor,
                          }}
                        >
                          <EditableText
                            value={teacher.role}
                            onChange={(v) => onUpdateTeacherCard(idx, 'role', v)}
                          />
                        </span>
                      </div>

                      <EditableText
                        value={teacher.message}
                        onChange={(v) => onUpdateTeacherCard(idx, 'message', v)}
                        multiline
                        className={`font-news text-[#1f1d1a] whitespace-pre-line text-justify ${
                          isLong ? 'text-[11.8px] leading-[1.5]' : 'text-[13.6px] leading-[1.62]'
                        }`}
                      />
                    </div>

                    <div className="pt-2.5 mt-2 border-t border-dotted border-[#141210]/35 flex items-end justify-between gap-2">
                      <EditableText
                        value={teacher.signOff}
                        onChange={(v) => onUpdateTeacherCard(idx, 'signOff', v)}
                        multiline
                        className="font-caveat font-bold text-[19.5px] leading-[1.15] text-[#141210] whitespace-pre-line"
                      />
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* MINIMAL INFORMAL BOTTOM LINE (no formal school bar!) */}
        <footer className="mt-[4mm] px-[10mm] flex items-center justify-between text-[7px] font-mono-zine tracking-[0.18em] text-[#44403c] shrink-0">
          <span className="font-caveat font-bold text-[16px] tracking-normal text-[#141210]">
            that’s a wrap — see you around, legends ♥
          </span>
          <span className="font-bold">PAGE 04 OF 04</span>
        </footer>
      </div>
    </section>
  )
}
