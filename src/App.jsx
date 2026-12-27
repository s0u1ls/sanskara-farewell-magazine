import { useCallback, useRef, useState } from 'react'
import { Printer, RotateCcw, Columns2, Rows4, Sparkles, BookOpen } from 'lucide-react'
import { INITIAL_MAGAZINE_DATA } from './data/magazineData'
import Page1Cover from './components/Page1Cover'
import Page2Childhood from './components/Page2Childhood'
import Page3Unfiltered from './components/Page3Unfiltered'
import Page4BackCover from './components/Page4BackCover'

const cloneInitial = () => structuredClone(INITIAL_MAGAZINE_DATA)

export default function App() {
  const [data, setData] = useState(cloneInitial)
  const [editionKey, setEditionKey] = useState('commerce')
  const [spreadView, setSpreadView] = useState(true)
  const [zoom, setZoom] = useState(0.78)
  const [toast, setToast] = useState('')
  const objectUrlsRef = useRef(new Set())

  const edition = data.editions[editionKey]

  const notify = useCallback((msg) => {
    setToast(msg)
    window.clearTimeout(notify._t)
    notify._t = window.setTimeout(() => setToast(''), 2400)
  }, [])

  const trackUrl = (url) => {
    if (typeof url === 'string' && url.startsWith('blob:')) {
      objectUrlsRef.current.add(url)
    }
    return url
  }

  const updateRoot = (field, value) => {
    const v = field === 'schoolCrest' ? trackUrl(value) : value
    setData((prev) => ({ ...prev, [field]: v }))
    if (field === 'schoolCrest') notify('School logo updated')
  }

  const updateEdition = (field, value) => {
    const v = field === 'coverPhoto' || field === 'coverBackdropPhoto' ? trackUrl(value) : value
    setData((prev) => ({
      ...prev,
      editions: {
        ...prev.editions,
        [editionKey]: {
          ...prev.editions[editionKey],
          [field]: v,
        },
      },
    }))
    if (field === 'coverPhoto') notify(`${edition.shortBadge} cover photo updated`)
  }

  const updateTeacherCard = (index, field, value) => {
    const v = field === 'photo' ? trackUrl(value) : value
    setData((prev) => ({
      ...prev,
      editions: {
        ...prev.editions,
        [editionKey]: {
          ...prev.editions[editionKey],
          teachers: prev.editions[editionKey].teachers.map((t, i) =>
            i === index ? { ...t, [field]: v } : t
          ),
        },
      },
    }))
    if (field === 'photo') notify('Teacher Polaroid photo updated')
  }

  const updatePage2 = (field, value) => {
    setData((prev) => ({
      ...prev,
      page2: { ...prev.page2, [field]: value },
    }))
  }

  const updatePage3 = (field, value) => {
    setData((prev) => ({
      ...prev,
      page3: { ...prev.page3, [field]: value },
    }))
  }

  const updatePage2Slot = (slotId, src, caption) => {
    if (src) trackUrl(src)
    setData((prev) => ({
      ...prev,
      page2: {
        ...prev.page2,
        slots: prev.page2.slots.map((s) =>
          s.id === slotId
            ? {
                ...s,
                ...(src !== undefined ? { src } : {}),
                ...(caption !== undefined ? { caption } : {}),
              }
            : s
        ),
      },
    }))
    if (src !== undefined) notify('Childhood photo updated (auto B&W)')
  }

  const updatePage3Slot = (slotId, src, caption) => {
    if (src) trackUrl(src)
    setData((prev) => ({
      ...prev,
      page3: {
        ...prev.page3,
        slots: prev.page3.slots.map((s) =>
          s.id === slotId
            ? {
                ...s,
                ...(src !== undefined ? { src } : {}),
                ...(caption !== undefined ? { caption } : {}),
              }
            : s
        ),
      },
    }))
    if (src !== undefined) notify('Memories Polaroid updated')
  }

  const handleReset = () => {
    if (!window.confirm('Reset all photo swaps and text edits back to the defaults?')) return
    objectUrlsRef.current.forEach((u) => URL.revokeObjectURL(u))
    objectUrlsRef.current.clear()
    setData(cloneInitial())
    notify('Restored default layout & photos')
  }

  const handlePrint = () => {
    const prevTitle = document.title
    document.title = `The_Farewell_Times_Sanskara_${edition.shortBadge}_2025-2027`
    window.print()
    setTimeout(() => {
      document.title = prevTitle
    }, 500)
  }

  return (
    <div className="min-h-screen bg-[#1f1d1a] text-stone-100">
      {/* FLOATING TOP TOOLBAR — HIDDEN WHEN PRINTING */}
      <header className="no-print sticky top-0 z-40 px-3 pt-3 pb-2 pointer-events-none">
        <div className="max-w-6xl mx-auto pointer-events-auto bg-[#141210]/95 backdrop-blur-md border border-white/15 rounded-2xl shadow-[0_14px_38px_rgba(0,0,0,0.55)] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          {/* Brand */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 p-[2px] border border-white/25 overflow-hidden">
              <img
                src={data.schoolCrest || './sanskara-logo.png'}
                alt="Sanskara"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <div className="font-oswald text-sm font-bold tracking-[0.12em] text-[#f4efe6] uppercase">
                The Farewell Times
              </div>
              <div className="font-mono-zine text-[9.5px] text-stone-400 tracking-wider">
                4-Page A4 · Click any photo or text to edit
              </div>
            </div>
          </div>

          {/* 1-CLICK DUAL EDITION TOGGLE */}
          <div
            className="flex items-center bg-black/55 p-1 rounded-xl border border-white/10"
            role="group"
            aria-label="Select magazine edition"
          >
            <button
              type="button"
              onClick={() => {
                setEditionKey('commerce')
                notify('Commerce Edition active (Pages 1 & 4 updated)')
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono-zine uppercase tracking-wider font-bold transition cursor-pointer flex items-center gap-1.5 ${
                editionKey === 'commerce'
                  ? 'bg-[#c2410c] text-white shadow'
                  : 'text-stone-400 hover:text-stone-100'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Commerce Edition</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setEditionKey('science')
                notify('Science Edition active (Pages 1 & 4 updated)')
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono-zine uppercase tracking-wider font-bold transition cursor-pointer flex items-center gap-1.5 ${
                editionKey === 'science'
                  ? 'bg-[#0f766e] text-white shadow'
                  : 'text-stone-400 hover:text-stone-100'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Science Edition</span>
            </button>
          </div>

          {/* RIGHT CONTROLS */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setSpreadView((v) => !v)}
              className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/12 border border-white/10 text-[11px] font-mono-zine text-stone-200 flex items-center gap-1.5 cursor-pointer"
              title="Toggle Spread vs Stacked view"
            >
              {spreadView ? <Rows4 className="w-3.5 h-3.5" /> : <Columns2 className="w-3.5 h-3.5" />}
              <span className="hidden md:inline">{spreadView ? 'Stacked' : 'Spread'}</span>
            </button>

            <div className="hidden sm:flex items-center bg-white/5 border border-white/10 rounded-lg px-2 py-1 gap-1.5 text-[10.5px] font-mono-zine text-stone-300">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.1).toFixed(2)))}
                className="hover:text-white px-1 cursor-pointer"
                aria-label="Zoom out"
              >
                −
              </button>
              <span className="w-9 text-center">{Math.round(zoom * 100)}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.05, +(z + 0.1).toFixed(2)))}
                className="hover:text-white px-1 cursor-pointer"
                aria-label="Zoom in"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 border border-white/10 text-stone-300 hover:text-red-200 cursor-pointer"
              title="Reset all edits & photos"
              aria-label="Reset edits"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-xl bg-[#f4efe6] hover:bg-amber-200 text-[#141210] font-mono-zine text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md transition cursor-pointer"
              title="Print settings: A4 Portrait · Margins: None · Background Graphics: ON"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Export / Print 4-Page PDF</span>
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-1.5 px-2 flex items-center justify-between text-[10px] font-mono-zine text-stone-400">
          <span>
            Active: <strong className="text-stone-200">{edition.label}</strong> (Pages 2 &amp; 3 remain identical across both editions)
          </span>
          <span className="hidden md:inline">
            Print: <strong className="text-stone-200">A4 Portrait</strong> · Margins = <strong className="text-stone-200">None</strong> · Background graphics = <strong className="text-stone-200">ON</strong>
          </span>
        </div>
      </header>

      {/* TOAST */}
      {toast && (
        <div className="no-print fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#141210] border border-amber-300/40 text-[#f4efe6] px-4 py-2 rounded-full text-xs font-mono-zine shadow-xl">
          {toast}
        </div>
      )}

      {/* STRICTLY 4 A4 PAGES (DOM ORDER 1 → 2 → 3 → 4) */}
      <main className="magazine-workspace py-6 px-4 flex flex-col items-center gap-8 overflow-x-auto">
        {spreadView ? (
          <>
            <div className="no-print flex items-center gap-2 text-[10px] font-mono-zine uppercase tracking-[0.22em] text-stone-400 -mb-5">
              <span>Page 01 · Front Cover ({edition.label})</span>
              <span className="px-1.5 py-0.5 rounded bg-white/10 text-amber-200">
                Swaps Photo + Badge
              </span>
            </div>
            <div className="spread-row flex justify-center items-start" style={{ zoom }}>
              <Page1Cover
                data={data}
                edition={edition}
                onUpdateEdition={updateEdition}
                onUpdateRoot={updateRoot}
              />
            </div>

            <div className="no-print flex items-center gap-2 text-[10px] font-mono-zine uppercase tracking-[0.22em] text-stone-400 -mb-5 mt-2">
              <span>Inside Spread · Page 02 (Back to Childhood B&amp;W) &amp; Page 03 (Memories Scrapbook)</span>
              <span className="px-1.5 py-0.5 rounded bg-white/10 text-teal-200">
                Identical Across Both Editions
              </span>
            </div>
            <div
              className="spread-row flex flex-wrap xl:flex-nowrap justify-center items-start gap-8"
              style={{ zoom }}
            >
              <Page2Childhood
                page2={data.page2}
                onUpdatePage2={updatePage2}
                onUpdateSlot={updatePage2Slot}
              />
              <Page3Unfiltered
                page3={data.page3}
                onUpdatePage3={updatePage3}
                onUpdateSlot={updatePage3Slot}
              />
            </div>

            <div className="no-print flex items-center gap-2 text-[10px] font-mono-zine uppercase tracking-[0.22em] text-stone-400 -mb-5 mt-2">
              <span>Page 04 · Back Cover ({edition.label})</span>
              <span className="px-1.5 py-0.5 rounded bg-white/10 text-amber-200">
                Swaps Letters + Polaroids
              </span>
            </div>
            <div className="spread-row flex justify-center items-start" style={{ zoom }}>
              <Page4BackCover
                data={data}
                edition={edition}
                onUpdateTeacherCard={updateTeacherCard}
                onUpdateEdition={updateEdition}
              />
            </div>
          </>
        ) : (
          <div className="spread-row flex flex-col items-center gap-8" style={{ zoom }}>
            <Page1Cover
              data={data}
              edition={edition}
              onUpdateEdition={updateEdition}
              onUpdateRoot={updateRoot}
            />
            <Page2Childhood
              page2={data.page2}
              onUpdatePage2={updatePage2}
              onUpdateSlot={updatePage2Slot}
            />
            <Page3Unfiltered
              page3={data.page3}
              onUpdatePage3={updatePage3}
              onUpdateSlot={updatePage3Slot}
            />
            <Page4BackCover
              data={data}
              edition={edition}
              onUpdateTeacherCard={updateTeacherCard}
              onUpdateEdition={updateEdition}
            />
          </div>
        )}
      </main>
    </div>
  )
}
