import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const screenshots = [
  {
    title: 'Organizador de Archivos',
    description: 'Explora tu biblioteca de diseños de forma visual. Encuentra rápidamente lo que necesitas sin abrir archivo por archivo.',
    placeholder: '📁 ORGANIZADOR',
    color: 'violet',
  },
  {
    title: 'Visor de Detalle',
    description: 'Inspecciona cada trazo y capa. Asegúrate de que tu diseño está perfecto antes de enviarlo a la máquina.',
    placeholder: '👁️ VISOR',
    color: 'cyan',
  },
  {
    title: 'Conversor y Exportador',
    description: 'Herramientas potentes para convertir formatos antiguos y preparar tus archivos para LightBurn.',
    placeholder: '⚡ HERRAMIENTAS',
    color: 'violet',
  },
]

export default function ScreenshotCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1))
  }

  const currentScreenshot = screenshots[currentIndex]

  return (
    <section className='relative py-16 md:py-20 px-4 md:px-6 overflow-hidden'>
      <div className='max-w-4xl mx-auto'>
        {/* Header */}
        <div className='text-center mb-12'>
          <div className='inline-block px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/20 mb-4'>
            <span className='text-[10px] font-black uppercase tracking-widest text-cyan-400'>Interfaz</span>
          </div>
          <h2 className='text-3xl md:text-5xl font-black tracking-tighter mb-4 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent'>
            Diseñado para profesionales
          </h2>
          <p className='text-base text-white/50 max-w-xl mx-auto'>
            Interfaz moderna y eficiente que optimiza tu flujo de trabajo
          </p>
        </div>

        {/* Carousel */}
        <div className='relative max-w-3xl mx-auto'>
          {/* Screenshot Display */}
          <div className='relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md aspect-video mb-8 shadow-2xl'>
            {/* Placeholder Content */}
            <div
              className={`
              w-full h-full flex items-center justify-center text-center p-6 md:p-8
              bg-gradient-to-br
              ${currentScreenshot.color === 'violet' ? 'from-violet-600/10 to-violet-900/20' : 'from-cyan-500/10 to-cyan-900/20'}
            `}
            >
              <div className='space-y-3 md:space-y-4'>
                <div className='text-5xl md:text-8xl opacity-20'>{currentScreenshot.placeholder}</div>
                <h4 className='text-lg md:text-2xl font-bold text-white/50'>{currentScreenshot.title}</h4>
                <p class="text-[9px] md:text-[10px] text-white/20 uppercase tracking-[0.2em]">Application View Preview</p>
              </div>
            </div>

            {/* Navigation Arrows */}
            <div className='absolute inset-x-2 md:inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none'>
              <button
                onClick={goToPrevious}
                className='p-2 md:p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white pointer-events-auto hover:bg-black/60 transition-all active:scale-95'
              >
                <ChevronLeft size={18} />
              </button>

              <button
                onClick={goToNext}
                className='p-2 md:p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white pointer-events-auto hover:bg-black/60 transition-all active:scale-95'
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Info Card */}
          <div className='text-center mb-8 px-4'>
            <p className='text-sm md:text-base text-white/70 leading-relaxed font-medium'>
              {currentScreenshot.description}
            </p>
          </div>

          {/* Dots Navigation */}
          <div className='flex items-center justify-center gap-2'>
            {screenshots.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`
                  transition-all duration-300 rounded-full
                  ${index === currentIndex ? 'w-6 md:w-8 h-2 bg-gradient-to-r from-violet-500 to-cyan-400' : 'w-2 h-2 bg-white/10 hover:bg-white/30 active:bg-white/40'}
                `}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
