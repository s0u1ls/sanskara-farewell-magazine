import { useRef } from 'react'
import { Camera } from 'lucide-react'

/**
 * Displays the official Sanskara School logo PNG.
 * Still clickable to swap in another logo image file anytime.
 */
export default function SanskaraCrest({
  customLogo = './sanskara-logo.png',
  onUploadLogo,
  size = 64,
  inverted = false,
}) {
  const inputRef = useRef(null)

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file || !file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    onUploadLogo(url)
    e.target.value = ''
  }

  return (
    <div
      className="photo-slot relative inline-flex items-center justify-center cursor-pointer group shrink-0"
      style={{ width: size, height: size }}
      onClick={() => inputRef.current?.click()}
      title="Click to replace Sanskara School logo"
    >
      <div
        className="w-full h-full rounded-full overflow-hidden bg-white shadow-sm flex items-center justify-center p-[3px]"
        style={{
          border: inverted ? '2px solid #f4efe6' : '2px solid #141210',
        }}
      >
        <img
          src={customLogo || './sanskara-logo.png'}
          alt="Sanskara School Logo"
          className="w-full h-full object-contain"
          draggable={false}
        />
      </div>

      <div className="photo-slot-overlay no-print absolute inset-0 rounded-full bg-black/55 flex items-center justify-center text-white">
        <Camera className="w-4 h-4" />
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />
    </div>
  )
}
