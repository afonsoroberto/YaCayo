'use client'
import { useEffect } from 'react'

export default function CursorSpotlight() {
  useEffect(() => {
    const handler = (e: PointerEvent) => {
      document.body.style.setProperty('--mx', e.clientX + 'px')
      document.body.style.setProperty('--my', e.clientY + 'px')
    }
    window.addEventListener('pointermove', handler)
    return () => window.removeEventListener('pointermove', handler)
  }, [])
  return null
}