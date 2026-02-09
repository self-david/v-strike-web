import { useState } from 'react'
import { Zap, Layers, FolderOpen, Eye, Settings, FileCode } from 'lucide-react'

const features = [
  {
    icon: FolderOpen,
    title: 'Escaneo Inteligente',
    description: 'Selecciona tus carpetas y V-Strike escaneará automáticamente todos tus archivos SVG y LBRN2 al instante.',
    color: 'violet',
  },
  {
    icon: Settings,
    title: 'Organización Automática',
    description: 'Tus archivos se clasifican y organizan para que encuentres el diseño perfecto en segundos. Adiós al caos.',
    color: 'cyan',
  },
  {
    icon: Eye,
    title: 'Visor Especializado',
    description: 'Previsualiza tus diseños de corte láser con detalle, verificando capas y trazos antes de exportar.',
    color: 'violet',
  },
  {
    icon: Zap,
    title: 'Exportación a LightBurn',
    description: 'Envía tus diseños directamente a LightBurn optimizados y listos para el corte.',
    color: 'cyan',
  },
  {
    icon: FileCode,
    title: 'Conversor Integrado',
    description: 'Convierte archivos LBRN2 legacy a formato SVG estándar sin perder información de capas.',
    color: 'violet',
  },
  {
    icon: Layers,
    title: 'Gestión de Capas',
    description: 'Control total sobre las capas de tus diseños para un flujo de trabajo de corte más eficiente.',
    color: 'cyan',
  },
]

export default function FeaturesGrid() {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <section className='relative py-16 md:py-20 px-4 md:px-6 overflow-hidden'>
      {/* Section Header */}
      <div className='max-w-4xl mx-auto mb-12 text-center'>
        <div className='inline-block px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 mb-4'>
          <span className='text-[10px] font-black uppercase tracking-widest text-violet-400'>Características</span>
        </div>
        <h2 className='text-3xl md:text-5xl font-black tracking-tighter mb-4 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent'>
          Todo lo que necesitas
        </h2>
        <p className='text-base md:text-lg text-white/50 max-w-xl mx-auto'>
          Herramientas profesionales para gestionar y visualizar tus diseños láser
        </p>
      </div>

      {/* Features Grid */}
      <div className='max-w-6xl w-full mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 items-stretch'>
        {features.map((feature, index) => {
          const Icon = feature.icon
          const isHovered = hoveredIndex === index

          return (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`
                relative p-5 md:p-6 rounded-xl md:rounded-2xl bg-white/5 backdrop-blur-md border border-white/10
                transition-all duration-300 cursor-default group
                ${isHovered ? 'bg-white/10 border-white/20' : ''}
              `}
            >
              {/* Icon */}
              <div
                className={`
                inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-lg md:rounded-xl mb-3 md:mb-4
                bg-gradient-to-br transition-all duration-300
                ${feature.color === 'violet' ? 'from-violet-500/20 to-violet-600/20 text-violet-400' : 'from-cyan-400/20 to-cyan-500/20 text-cyan-400'}
                ${isHovered ? 'scale-110' : ''}
              `}
              >
                <Icon size={18} strokeWidth={2.5} />
              </div>

              {/* Title */}
              <h3 className='text-base md:text-lg font-bold mb-1.5 md:mb-2 text-white/90'>
                {feature.title}
              </h3>

              {/* Description */}
              <p className='text-white/50 leading-relaxed text-xs font-medium'>
                {feature.description}
              </p>

              {/* Hover Glow */}
              <div
                className={`
                absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10
                bg-gradient-to-br ${feature.color === 'violet' ? 'from-violet-500/10 to-transparent' : 'from-cyan-400/10 to-transparent'}
                blur-xl
              `}
              />
            </div>
          )
        })}
      </div>
    </section>
  )
}
