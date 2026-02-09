import { useState } from 'react'

export default function GlassCard({ title, description, icon }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={`
        relative p-6 md:p-8 rounded-[20px] md:rounded-[24px] bg-white/5 backdrop-blur-xl border border-white/10
        transition-all duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] cursor-pointer
        w-full max-w-sm mx-auto
        ${hovered ? 'translate-y-[-10px] scale-[1.02] shadow-[0_20px_40px_rgba(0,0,0,0.4)]' : 'translate-y-0 scale-100 shadow-[0_10px_20px_rgba(0,0,0,0.2)]'}
      `}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span
        className={`
          text-[2rem] md:text-[2.5rem] mb-3 md:mb-4 block transition-transform duration-300
          ${hovered ? 'rotate-[10deg]' : 'rotate-0'}
        `}
      >
        {icon}
      </span>
      <h3 className='text-xl md:text-2xl font-extrabold mb-2 bg-gradient-to-br from-white to-gray-400 bg-clip-text text-transparent'>
        {title}
      </h3>
      <p className='opacity-70 leading-relaxed text-white/70'>{description}</p>
    </div>
  )
}
