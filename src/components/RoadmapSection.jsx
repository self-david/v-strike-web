import { useState } from 'react'
import { Rocket, Clock, CheckCircle2, Circle } from 'lucide-react'

const roadmapItems = [
  {
    status: 'completed',
    title: 'V-Strike 1.0.0 Release',
    description: 'Lanzamiento inicial con conversión core y gestión de capas.',
    date: 'Feb 2026',
  },
  {
    status: 'in-progress',
    title: 'Batch Processing',
    description: 'Conversión múltiple de archivos de forma simultánea.',
    date: 'Q2 2026',
  },
  {
    status: 'planned',
    title: 'Mobile App Companion',
    description: 'Monitoreo de estado de corte y visor de archivos en móvil.',
    date: 'Q3 2026',
  },
  {
    status: 'planned',
    title: 'Cloud Sync',
    description: 'Sincronización de configuraciones y historial entre dispositivos.',
    date: 'Q4 2026',
  },
]

export default function RoadmapSection() {
  return (
    <section className='relative py-16 md:py-20 px-4 md:px-6 overflow-hidden'>
      {/* Background Glow */}
      <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] aspect-square bg-cyan-400/5 rounded-full blur-[120px] pointer-events-none -z-10' />

      <div className='max-w-6xl mx-auto relative'>
        {/* Header */}
        <div className='text-center mb-12'>
          <div className='inline-block px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/20 mb-4'>
            <span className='text-[10px] font-black uppercase tracking-widest text-cyan-400'>Futuro</span>
          </div>
          <h2 className='text-3xl md:text-5xl font-black tracking-tighter mb-4 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent'>
            Roadmap
          </h2>
          <p className='text-base text-white/50 max-w-xl mx-auto font-medium'>
            Nuestra visión para el futuro y las próximas funcionalidades
          </p>
        </div>

        {/* Roadmap Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5'>
          {roadmapItems.map((item, index) => {
            const isCompleted = item.status === 'completed'
            const isInProgress = item.status === 'in-progress'

            return (
              <div
                key={index}
                className={`
                  relative p-5 md:p-6 rounded-xl md:rounded-2xl bg-white/5 backdrop-blur-md border border-white/10
                  transition-all duration-300 hover:bg-white/10
                  ${isInProgress ? 'border-cyan-400/30' : ''}
                `}
              >
                {/* Status Icon */}
                <div className='flex items-center justify-between mb-4'>
                  <div
                    className={`
                    w-10 h-10 rounded-xl flex items-center justify-center
                    ${isCompleted ? 'bg-emerald-500/20 text-emerald-400' : isInProgress ? 'bg-cyan-400/20 text-cyan-400' : 'bg-white/10 text-white/30'}
                  `}
                  >
                    {isCompleted ? <CheckCircle2 size={20} /> : isInProgress ? <Rocket size={20} /> : <Clock size={20} /> }
                  </div>
                  <span className='text-[10px] font-black uppercase tracking-widest text-white/20'>{item.date}</span>
                </div>

                {/* Content */}
                <h3 className={`text-lg font-bold mb-2 ${isCompleted ? 'text-white/30 line-through' : 'text-white/90'}`}>
                  {item.title}
                </h3>
                <p className='text-xs text-white/40 leading-relaxed font-medium'>{item.description}</p>

                {/* Status Badge */}
                <div className='mt-5 pt-4 border-t border-white/5'>
                   <span className={`text-[9px] font-black uppercase tracking-[0.15em] ${isCompleted ? 'text-emerald-400/50' : isInProgress ? 'text-cyan-400' : 'text-white/10'}`}>
                     {isCompleted ? 'Hecho' : isInProgress ? 'En Curso' : 'Planeado'}
                   </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
