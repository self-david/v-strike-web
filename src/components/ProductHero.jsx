import { useState } from 'react'
import { Download, Monitor, Github } from 'lucide-react'

export default function ProductHero({ currentVersion, downloadLink, githubLink }) {
  const [hoveredCTA, setHoveredCTA] = useState(false)

  return (
    <section className='relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden px-4 md:px-6 py-16 md:py-20'>
      {/* Background Glow */}
      <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] aspect-square bg-gradient-to-br from-violet-500/10 to-cyan-400/10 rounded-full blur-[120px] pointer-events-none animate-pulse -z-10' />

      <div className='relative z-10 max-w-4xl w-full text-center mx-auto flex flex-col items-center'>
        {/* Logo/Icon */}
        <div className='w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-2xl md:rounded-3xl bg-transparent mb-5 md:mb-6 shadow-[0_0_50px_rgba(124,77,255,0.3)] flex items-center justify-center overflow-hidden'>
          <img src='/icon.png' alt='V-Strike Logo' className='w-full h-full object-cover' />
        </div>

        {/* Title */}
        <h1 className='text-[2.75rem] sm:text-5xl md:text-7xl font-black tracking-tighter leading-none mb-3 md:mb-4 bg-gradient-to-r from-white via-violet-200 to-cyan-200 bg-clip-text text-transparent'>
          V-STRIKE
        </h1>

        {/* Tagline */}
        <div className='max-w-2xl mx-auto px-4'>
          <p className='text-base md:text-xl text-white/70 font-medium mb-2 md:mb-3 leading-relaxed'>
            El <span className='text-violet-400'>Visor Inteligente</span> y Organizador de archivos <span className='text-cyan-400'>SVG</span> definitivo
          </p>

          <p className='text-xs md:text-base text-white/40 mb-8 md:mb-10 leading-relaxed'>
            Escanea, organiza y previsualiza tus diseños láser
          </p>
        </div>

        {/* Version Badge */}
        <div className='inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white/5 border border-white/10 mb-8 md:mb-10 backdrop-blur-md'>
          <div className='w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse' />
          <span className='text-[10px] md:text-xs font-bold uppercase tracking-widest text-white/60'>
            v{currentVersion}
          </span>
          <span className='px-1.5 md:px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[9px] md:text-[10px] font-black uppercase'>
            Estable
          </span>
        </div>

        {/* CTA Buttons */}
        <div className='flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 mb-10 md:mb-14 w-full px-4'>
          <a
            href={downloadLink}
            onMouseEnter={() => setHoveredCTA(true)}
            onMouseLeave={() => setHoveredCTA(false)}
            className='w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-black text-sm md:text-base uppercase tracking-wider transition-all duration-300 hover:shadow-[0_0_40px_rgba(124,77,255,0.4)] hover:scale-105 flex items-center justify-center gap-2 shadow-lg'
          >
            <Download
              size={20}
              className={`transition-transform duration-300 ${hoveredCTA ? 'translate-y-1' : ''}`}
            />
            Descargar
          </a>

          <a
            href={githubLink}
            target='_blank'
            rel='noopener noreferrer'
            className='w-full sm:w-auto px-6 md:px-7 py-4 md:py-5 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-xs md:text-sm uppercase tracking-wide hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm'
          >
            <Github size={18} />
            GitHub
          </a>
        </div>

        {/* Features Pills */}
        <div className='flex flex-wrap items-center justify-center gap-2 max-w-2xl px-4'>
          {[
            { icon: '⚡', text: 'Conversión' },
            { icon: '🎨', text: 'Capas' },
            { icon: '📁', text: 'Gestión' },
            { icon: '👁️', text: 'Preview' },
          ].map((feature, index) => (
            <div
              key={index}
              className='flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl bg-white/5 border border-white/10 backdrop-blur-md text-[10px] md:text-xs font-bold text-white/50 hover:text-white/80 hover:bg-white/10 transition-all cursor-default'
            >
              <span className='text-sm md:text-base'>{feature.icon}</span>
              <span>{feature.text}</span>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className='absolute bottom-8 left-1/2 -translate-x-1/2 opacity-30'>
          <div className='w-5 h-8 rounded-full border border-white/30 flex items-start justify-center p-1.5'>
            <div className='w-1 h-1.5 rounded-full bg-white/50 animate-bounce' />
          </div>
        </div>
      </div>
    </section>
  )
}
