import PhotoSlot from './PhotoSlot'
import EditableText from './EditableText'

/**
 * Page 4 — Back Cover: Open Journal / Notebook Design Language
 * Inspired directly by the serene open Moleskine reference:
 * pale mist-to-sage wash background, soft coral crayon spiral doodle,
 * two stacked open rounded notebooks with cream lined "notes" pages,
 * center gutter spine shadow, handwritten cursive teacher letters,
 * hand-drawn circled signatures, and Polaroid photos clipped straight onto
 * the page with sleek rose-gold paperclips!
 */
export default function Page4BackCover({
  data,
  edition,
  onUpdateTeacherCard,
}) {
  const isScience = edition.id === 'science'

  const renderPaperclip = () => (
    <svg
      className="pointer-events-none absolute -top-[6mm] left-1/2 -translate-x-1/2 z-30 drop-shadow-[0_2px_3px_rgba(0,0,0,0.28)]"
      width="22"
      height="54"
      viewBox="0 0 26 62"
      fill="none"
    >
      <path
        d="M19 14 V44 C19 52 13 58 8 58 C3 58 2 52 2 45 V12 C2 6 6 2 11.5 2 C17 2 22 6 22 13 V42 C22 46 19 49 15 49 C11.5 49 9.5 46 9.5 42 V16"
        stroke="#d8a395"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M19 14 V44 C19 52 13 58 8 58"
        stroke="#f3d4ca"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  )

  return (
    <section
      className="magazine-page relative flex flex-col justify-between overflow-hidden select-none"
      style={{
        background: isScience
          ? 'linear-gradient(180deg, #eff4ef 0%, #e5ede6 40%, #9db39f 62%, #7c9680 100%)'
          : 'linear-gradient(180deg, #f6f1ea 0%, #efe6db 40%, #cbb49e 64%, #ab8f79 100%)',
      }}
      aria-label="Page 4 Open Journal Farewell Letters"
    >
      {/* Subtle organic painted wash / shimmer at bottom half (echoes sunlit water texture in ref!) */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] z-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 38px 9px at 20% 25%, rgba(255,255,255,0.6) 0%, transparent 70%), radial-gradient(ellipse 54px 12px at 68% 48%, rgba(255,255,255,0.5) 0%, transparent 70%), radial-gradient(ellipse 28px 8px at 42% 72%, rgba(255,255,255,0.55) 0%, transparent 70%), radial-gradient(ellipse 46px 10px at 84% 78%, rgba(255,255,255,0.45) 0%, transparent 70%), radial-gradient(ellipse 22px 6px at 14% 82%, rgba(255,255,255,0.5) 0%, transparent 70%)',
        }}
      />
      <div className="grain-overlay absolute inset-0 z-0 opacity-24" />

      {/* Soft coral-peach crayon spiral doodle curling across the top-left (exact ref signature!) */}
      <svg
        className="pointer-events-none absolute top-[3mm] left-[-10mm] z-[24] opacity-75"
        width="255"
        height="175"
        viewBox="0 0 280 190"
        fill="none"
      >
        <path
          d="M-10 88 C28 148, 86 130, 74 72 C64 26, 26 42, 42 88 C58 134, 146 132, 148 64 C150 20, 108 26, 118 76 C128 124, 212 118, 224 44"
          stroke={isScience ? '#eb9b88' : '#e07a5f'}
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeDasharray="1 1.5"
          opacity="0.72"
        />
        <path
          d="M-4 92 C32 146, 84 128, 72 74 C62 32, 30 46, 46 90 C62 132, 144 128, 146 66 C148 24, 112 30, 122 78 C132 122, 210 116, 222 48"
          stroke={isScience ? '#f4b9aa' : '#f2b5a2'}
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.65"
        />
      </svg>

      {/* Delicate soft bottom-right crayon loop */}
      <svg
        className="pointer-events-none absolute bottom-[8mm] right-[-6mm] z-[24] opacity-55"
        width="170"
        height="120"
        viewBox="0 0 180 130"
        fill="none"
      >
        <path
          d="M12 110 C42 40, 110 38, 102 84 C96 116, 60 100, 82 64 C104 28, 162 28, 174 62"
          stroke={isScience ? '#fdf8f3' : '#f9ece2'}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </svg>

      {/* MAIN STACK: Tiny understated edition header + 2 stacked OPEN MOLESKINE JOURNALS */}
      <div className="relative z-10 flex flex-col h-full justify-between px-[11mm] pt-[8mm] pb-[6.5mm] gap-[5.5mm]">
        {/* Whisper-quiet informal top label */}
        <header className="flex items-center justify-between px-1 shrink-0">
          <div className="flex items-baseline gap-2.5">
            <span className="font-garamond italic text-[20px] leading-none text-[#2c342e]">
              notes from our teachers
            </span>
            <span className="font-mono-zine text-[7px] tracking-[0.22em] uppercase text-[#4a554c]">
              · {edition.shortBadge} · {data.academicYear}
            </span>
          </div>
          <span className="font-caveat font-bold text-[16px] text-[#3a453c]">
            keep these forever ♥
          </span>
        </header>

        {/* TWO STACKED OPEN NOTEBOOKS */}
        <div className="flex-1 min-h-0 flex flex-col justify-between gap-[6.5mm]">
          {edition.teachers.map((teacher, idx) => {
            const isLong = (teacher.message || '').length > 560
            const photoOnRight = idx === 0

            const notebookTextPage = (
              <div className="relative flex-1 min-w-0 px-[6.5mm] py-[4.5mm] flex flex-col justify-between lined-letter-bg">
                {/* Tiny corner 'notes' label echoing the Moleskine reference */}
                <div
                  className={`font-garamond italic text-[11px] text-[#8d8475] mb-1 shrink-0 ${
                    photoOnRight ? 'text-left' : 'text-right'
                  }`}
                >
                  notes
                </div>

                {/* Handwritten cursive ink farewell letter */}
                <div className="flex-1 min-h-0 flex flex-col justify-center">
                  <EditableText
                    value={teacher.message}
                    onChange={(v) => onUpdateTeacherCard(idx, 'message', v)}
                    multiline
                    className={`font-caveat font-semibold text-[#23211e] whitespace-pre-line ${
                      isLong
                        ? 'text-[13.4px] leading-[1.16]'
                        : 'text-[16px] leading-[1.24]'
                    }`}
                  />
                </div>

                {/* Circled handwritten signature (matches "GO DEEPER" pen circle in reference!) */}
                <div className="mt-2 flex items-center justify-between gap-2 shrink-0">
                  <div className="relative inline-block px-3 py-1">
                    <svg
                      className="pointer-events-none absolute inset-0 w-full h-full"
                      viewBox="0 0 180 44"
                      preserveAspectRatio="none"
                      fill="none"
                    >
                      <path
                        d="M12 24 C8 8, 165 4, 170 22 C175 40, 18 42, 10 24 C6 15, 76 6, 152 12"
                        stroke="#2b2824"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        opacity="0.72"
                      />
                    </svg>
                    <EditableText
                      value={teacher.signOff}
                      onChange={(v) => onUpdateTeacherCard(idx, 'signOff', v)}
                      multiline
                      className={`font-caveat font-bold text-[#1b1917] whitespace-pre-line relative z-10 ${
                        isLong ? 'text-[14.5px] leading-[1.08]' : 'text-[15.5px] leading-[1.1]'
                      }`}
                    />
                  </div>
                </div>
              </div>
            )

            const notebookPhotoPage = (
              <div className="relative w-[78mm] shrink-0 px-[6.5mm] py-[4.5mm] flex flex-col justify-between lined-letter-bg">
                <div
                  className={`font-garamond italic text-[11px] text-[#8d8475] mb-1 shrink-0 ${
                    photoOnRight ? 'text-right' : 'text-left'
                  }`}
                >
                  notes
                </div>

                {/* Polaroid clipped right onto the open notebook page with a rose-gold paperclip! */}
                <div className="my-auto relative flex flex-col items-center">
                  <div
                    className="relative bg-white p-[2.6mm] pb-[5.5mm] shadow-[0_10px_22px_rgba(30,26,22,0.22)] border border-black/8 w-full"
                    style={{ transform: `rotate(${teacher.polaroidTilt})` }}
                  >
                    {renderPaperclip()}
                    <PhotoSlot
                      src={teacher.photo}
                      alt={teacher.name}
                      objectPosition={teacher.photoPosition}
                      label={`${teacher.name} Polaroid`}
                      onUpload={(url) => onUpdateTeacherCard(idx, 'photo', url)}
                      className={`w-full bg-stone-900 ${isLong ? 'h-[56mm]' : 'h-[50mm]'}`}
                    />
                    <div className="pt-[2.2mm] text-center">
                      <EditableText
                        value={teacher.name}
                        onChange={(v) => onUpdateTeacherCard(idx, 'name', v)}
                        className="font-caveat font-bold text-[16.5px] leading-none text-[#1e1b18]"
                      />
                    </div>
                  </div>
                </div>

                <div className="text-center shrink-0">
                  <EditableText
                    value={teacher.polaroidCaption}
                    onChange={(v) => onUpdateTeacherCard(idx, 'polaroidCaption', v)}
                    className="font-garamond italic text-[11px] text-[#6d6558]"
                  />
                </div>
              </div>
            )

            return (
              <article
                key={teacher.id}
                className={`relative flex rounded-[5px] bg-[#1e293b] p-[1.8mm] shadow-[0_18px_36px_rgba(24,34,26,0.34),0_3px_8px_rgba(0,0,0,0.2)] min-h-0 ${
                  isLong ? 'flex-[1.28]' : 'flex-[0.94]'
                }`}
                style={{ transform: `rotate(${teacher.cardTilt})` }}
              >
                {/* Open notebook cream double-page spread */}
                <div className="relative flex w-full h-full rounded-[3px] overflow-hidden bg-[#faf6ec]">
                  {photoOnRight ? (
                    <>
                      {notebookTextPage}
                      {/* Realistic center spine gutter shadow */}
                      <div
                        className="w-[5mm] shrink-0 z-10 pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(to right, rgba(60,52,42,0.03) 0%, rgba(40,34,26,0.16) 45%, rgba(20,18,14,0.24) 50%, rgba(40,34,26,0.12) 56%, rgba(60,52,42,0.02) 100%)',
                        }}
                      />
                      {notebookPhotoPage}
                    </>
                  ) : (
                    <>
                      {notebookPhotoPage}
                      {/* Realistic center spine gutter shadow */}
                      <div
                        className="w-[5mm] shrink-0 z-10 pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(to right, rgba(60,52,42,0.03) 0%, rgba(40,34,26,0.16) 45%, rgba(20,18,14,0.24) 50%, rgba(40,34,26,0.12) 56%, rgba(60,52,42,0.02) 100%)',
                        }}
                      />
                      {notebookTextPage}
                    </>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        {/* Quiet minimal bottom footer */}
        <footer className="flex items-center justify-between px-1 shrink-0">
          <span className="font-garamond italic text-[13px] text-[#fdfaf3] drop-shadow-[0_1px_2px_rgba(0,0,0,0.28)]">
            turned pages, lasting memories
          </span>
          <span className="font-mono-zine text-[6.8px] tracking-[0.22em] text-[#fdfaf3]/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.28)]">
            PAGE 04 OF 04
          </span>
        </footer>
      </div>
    </section>
  )
}
