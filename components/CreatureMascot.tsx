interface CreatureMascotProps {
  size?: number
  saying?: string
}

export default function CreatureMascot({ size = 200, saying }: CreatureMascotProps) {
  return (
    <div className="relative inline-flex flex-col items-center">
      {saying && (
        <div className="mb-2 animate-wobble rounded-full border-4 border-ink bg-white px-4 py-1 font-display text-xl font-bold">
          {saying}
        </div>
      )}
      <svg width={size} height={size} viewBox="0 0 200 200" className="animate-float drop-shadow-xl" aria-label="White creature">
        <ellipse cx="100" cy="185" rx="55" ry="8" fill="rgba(0,0,0,0.08)" />
        <path
          d="M40 120 C30 60 70 30 100 30 C130 30 170 60 160 120 C158 160 135 175 100 175 C65 175 42 160 40 120 Z"
          fill="#FFFFFF"
          stroke="#2B2A33"
          strokeWidth="5"
        />
        <path d="M62 50 C55 30 70 22 78 40" fill="#FFFFFF" stroke="#2B2A33" strokeWidth="5" strokeLinecap="round" />
        <path d="M138 50 C145 30 130 22 122 40" fill="#FFFFFF" stroke="#2B2A33" strokeWidth="5" strokeLinecap="round" />
        <g className="animate-blink" style={{ transformOrigin: '100px 95px' }}>
          <ellipse cx="78" cy="95" rx="7" ry="10" fill="#2B2A33" />
          <ellipse cx="122" cy="95" rx="7" ry="10" fill="#2B2A33" />
          <circle cx="80" cy="91" r="2.5" fill="#fff" />
          <circle cx="124" cy="91" r="2.5" fill="#fff" />
        </g>
        <ellipse cx="62" cy="118" rx="10" ry="6" fill="#FBCFE8" />
        <ellipse cx="138" cy="118" rx="10" ry="6" fill="#FBCFE8" />
        <path d="M85 120 Q100 145 115 120 Z" fill="#2B2A33" stroke="#2B2A33" strokeWidth="4" strokeLinejoin="round" />
        <path d="M93 130 Q100 137 107 130" fill="#F87171" />
      </svg>
    </div>
  )
}