import { useState, useRef, useEffect } from 'react'

export default function BeforeAfterSlider({ beforeImage, afterImage, heightClass = "h-[450px]" }) {
  const [sliderPos, setSliderPos] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef(null)

  const handleMove = (clientX) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const pos = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPos(pos)
  }

  const handleTouchMove = (e) => {
    if (!isDragging) return
    handleMove(e.touches[0].clientX)
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    handleMove(e.clientX)
  }

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false)
    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('touchend', handleMouseUp)
    return () => {
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('touchend', handleMouseUp)
    }
  }, [isDragging])

  return (
    <div 
      ref={containerRef}
      className={`relative w-full ${heightClass} overflow-hidden rounded-[32px] select-none cursor-ew-resize shadow-premium`}
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={() => setIsDragging(true)}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
    >
      {/* AFTER image (Background) */}
      <div className="absolute inset-0 w-full h-full">
        <img src={afterImage} alt="After design" className="w-full h-full object-cover" />
        <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs px-4 py-2 rounded-full uppercase tracking-[0.15em] font-semibold z-10">After (Luxe)</div>
      </div>

      {/* BEFORE image (Foreground, clipped) */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
      >
        <img 
          src={beforeImage} 
          alt="Before design" 
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm text-white text-xs px-4 py-2 rounded-full uppercase tracking-[0.15em] font-semibold z-10">Before (Raw)</div>
      </div>

      {/* Drag Handle Divider Line */}
      <div 
        className="absolute inset-y-0 w-0.5 bg-white shadow-lg pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      />

      {/* Drag Handle Circle */}
      <div 
        className="absolute top-1/2 w-10 h-10 -mt-5 -ml-5 rounded-full bg-white border border-[#B88A44] shadow-premium flex items-center justify-center pointer-events-none transition-transform duration-200"
        style={{ 
          left: `${sliderPos}%`,
          transform: isDragging ? 'scale(1.15)' : 'scale(1)'
        }}
      >
        <svg className="w-4 h-4 text-[#B88A44]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M8 9l-3 3 3 3m8-6l3 3-3 3" />
        </svg>
      </div>
    </div>
  )
}
