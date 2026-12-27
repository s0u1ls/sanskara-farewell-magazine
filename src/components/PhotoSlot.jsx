import { useRef, useState } from 'react'
import { Camera } from 'lucide-react'

/**
 * Clickable, drag-and-drop photo slot.
 * Clicking opens the laptop file picker (instant Object URL swap).
 */
export default function PhotoSlot({
  src,
  alt = 'Magazine photo',
  onUpload,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  label = 'Replace photo',
  children,
}) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    onUpload(url)
  }

  const onInputChange = (e) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
    e.target.value = ''
  }

  const onDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) handleFile(file)
  }

  return (
    <div
      className={`photo-slot relative overflow-hidden cursor-pointer group ${className} ${
        dragging ? 'ring-4 ring-amber-400 ring-inset' : ''
      }`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      title={`Click or drop image to replace: ${label}`}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className={`w-full h-full object-cover block select-none ${imgClassName}`}
          style={{ objectPosition }}
          draggable={false}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-stone-200 text-stone-500 gap-1 p-2 text-center">
          <Camera className="w-5 h-5" />
          <span className="text-[9px] font-mono-zine uppercase tracking-wider">{label}</span>
        </div>
      )}

      {children}

      {/* Hover-only interactive overlay (never printed) */}
      <div className="photo-slot-overlay no-print absolute inset-0 bg-black/50 flex items-center justify-center p-2 text-white backdrop-blur-[1px]">
        <div className="flex items-center gap-1.5 bg-black/85 px-2.5 py-1 rounded-full text-[9px] font-mono-zine uppercase tracking-wider border border-white/25 shadow">
          <Camera className="w-3 h-3" />
          <span>Upload Photo</span>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={onInputChange}
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  )
}
