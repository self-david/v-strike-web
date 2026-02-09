import { useState } from 'react'
import { Download, Monitor, Github, ExternalLink, Package } from 'lucide-react'

export default function DownloadSection({ currentVersion, downloadLinks }) {
  const [hoveredPlatform, setHoveredPlatform] = useState(null)

  // Detectar OS del usuario
  const detectOS = () => {
    if (typeof window === 'undefined') return 'windows'
    const userAgent = window.navigator.userAgent.toLowerCase()
    if (userAgent.includes('mac')) return 'mac'
    if (userAgent.includes('linux')) return 'linux'
    return 'windows'
  }

  const detectedOS = detectOS()

  const platforms = [
    {
      id: 'windows',
      name: 'Windows',
      icon: Monitor,
      size: '~17 MB',
      link: downloadLinks.windows,
      recommended: detectedOS === 'windows',
    },
  ]

  const recommendedPlatform = platforms.find((p) => p.recommended) || platforms[0]

  return (
    <section className='relative py-16 md:py-20 px-4 md:px-6 overflow-hidden'>
      {/* Background */}
      <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1000px] aspect-square bg-gradient-to-br from-violet-500/5 to-cyan-400/5 rounded-full blur-[150px] pointer-events-none -z-10' />

      <div className='max-w-4xl mx-auto relative z-10'>
        {/* Header */}
        <div className='text-center mb-12'>
          <div className='inline-block px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 mb-4'>
            <span className='text-[10px] font-black uppercase tracking-widest text-violet-400'>Descarga</span>
          </div>
          <h2 className='text-3xl md:text-5xl font-black tracking-tighter mb-4 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent'>
            Empieza hoy mismo
          </h2>
          <p className='text-base text-white/50 max-w-xl mx-auto mb-10 font-medium'>
            Lleva tu flujo de trabajo de corte láser al siguiente nivel con V-Strike
          </p>

          {/* Version Badge */}
          <div className='inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md'>
            <Package size={16} className='text-cyan-400' />
            <div className='flex flex-col items-start'>
              <span className='text-[8px] font-black uppercase tracking-widest text-white/30'>Versión Actual</span>
              <span className='text-sm font-black text-white'>{currentVersion}</span>
            </div>
            <div className='w-px h-6 bg-white/10 mx-1' />
            <span className='text-[10px] font-bold text-emerald-400 uppercase tracking-tighter'>Estable</span>
          </div>
        </div>

        {/* Main Download Card */}
        <div className='relative p-6 md:p-10 rounded-2xl md:rounded-3xl bg-gradient-to-br from-violet-600/10 via-white/5 to-cyan-500/10 border border-white/10 backdrop-blur-md mb-6 md:mb-8 overflow-hidden text-center flex flex-col items-center justify-center shadow-xl'>
          <div className='relative z-10 w-full flex flex-col items-center'>
            <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-400 text-[9px] md:text-[10px] font-black uppercase tracking-wider mb-4 md:mb-6 border border-cyan-400/20'>
              <Monitor size={11} />
              Arquitectura {platforms[0].size.includes('bit') ? platforms[0].size : '64-bit'}
            </div>

            <h3 className='text-xl md:text-2xl font-black mb-5 md:mb-6 text-white uppercase tracking-tight'>{recommendedPlatform.name}</h3>

            <a
              href={recommendedPlatform.link}
              className='w-full sm:w-auto inline-flex items-center justify-center gap-3 md:gap-4 px-10 md:px-12 py-5 md:py-6 rounded-xl md:rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-black text-base md:text-lg uppercase tracking-wider transition-all duration-300 hover:shadow-[0_0_50px_rgba(124,77,255,0.4)] hover:scale-105 active:scale-100 group relative overflow-hidden'
            >
              <Download size={22} className='group-hover:translate-y-1 transition-transform' />
              Obtener V-Strike
              <div className='absolute -inset-1 bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10' />
            </a>

            <p className='text-[10px] text-white/30 mt-6 font-bold uppercase tracking-widest'>
              Gratuito • Sin publicidad • Seguro
            </p>
          </div>
        </div>

        {/* Additional Options */}
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4'>
          {/* GitHub Releases */}
          <a
            href={downloadLinks.github}
            target='_blank'
            rel='noopener noreferrer'
            className='p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all group flex items-center justify-between'
          >
            <div className='flex items-center gap-4'>
              <div className='p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors'>
                <Github size={20} className='text-white/60' />
              </div>
              <div className='text-left'>
                <h4 className='font-bold text-sm text-white'>GitHub Releases</h4>
                <p className='text-[10px] text-white/40 uppercase tracking-tight'>Código y Versiones</p>
              </div>
            </div>
            <ExternalLink size={14} className='text-white/20' />
          </a>

          {/* Requirements */}
          <div className='p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-4'>
            <div className='p-3 rounded-xl bg-violet-500/10'>
              <Monitor size={20} className='text-violet-400' />
            </div>
            <div className='text-left'>
              <h4 className='font-bold text-sm text-white'>Requisitos</h4>
              <p className='text-[10px] text-white/40 uppercase tracking-tight'>Win 10/11 • 100MB RAM</p>
            </div>
          </div>
        </div>

        {/* Installation Note */}
        <div className='mt-8 p-4 rounded-xl bg-cyan-400/5 border border-cyan-400/10'>
          <p className='text-[11px] text-white/40 text-center font-medium leading-relaxed'>
            <span className='font-bold text-cyan-400/50 uppercase mr-2'>Instalación:</span> 
            Descarga el ejecutable y lánzalo. V-Strike es portable y no requiere permisos de administrador.
          </p>
        </div>
      </div>
    </section>
  )
}
