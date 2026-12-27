import { useEffect, useRef } from 'react'

/**
 * Uncontrolled-feel contentEditable block that syncs external changes
 * (such as Science <-> Commerce edition swaps) cleanly without jumping cursor.
 */
export default function EditableText({
  as: Tag = 'div',
  value,
  onChange,
  className = '',
  style,
  multiline = false,
  title = 'Click to edit text',
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (document.activeElement === el) return
    const normalized = value ?? ''
    if (el.innerText !== normalized) {
      el.innerText = normalized
    }
  }, [value])

  const handleBlur = () => {
    const el = ref.current
    if (!el || !onChange) return
    const next = el.innerText.replace(/\r\n/g, '\n')
    if (next !== (value ?? '')) {
      onChange(next)
    }
  }

  const handleKeyDown = (e) => {
    if (!multiline && e.key === 'Enter') {
      e.preventDefault()
      e.currentTarget.blur()
    }
  }

  return (
    <Tag
      ref={ref}
      contentEditable
      suppressContentEditableWarning
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      className={className}
      style={style}
      title={title}
    />
  )
}
