import { useState } from 'react'
import { ChevronDown, Calendar, Package, CheckCircle2 } from 'lucide-react'

const tagColors = {
  emerald: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  violet: 'bg-violet-500/20 text-violet-400 border-violet-500/30',
  gray: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
}

export default function VersionTimeline({ releases }) {
  const [expandedVersion, setExpandedVersion] = useState(releases[0]?.version || null)

  const toggleVersion = (version) => {
    setExpandedVersion(expandedVersion === version ? null : version)
  }

  return (
    <section className='relative py-16 md:py-20 px-4 md:px-6 overflow-hidden'>
      {/* Background Accent */}
      <div className='absolute top-1/2 right-0 w-full max-w-[600px] aspect-square bg-violet-500/5 rounded-full blur-[120px] pointer-events-none -z-10' />

      <div className='max-w-4xl mx-auto relative'>
        {/* Section Header */}
        <div className='text-center mb-12'>
          <div className='inline-block px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/20 mb-4'>
            <span className='text-[10px] font-black uppercase tracking-widest text-cyan-400'>Historial</span>
          </div>
          <h2 className='text-3xl md:text-5xl font-black tracking-tighter mb-4 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent'>
            Changelog
          </h2>
          <p className='text-base text-white/50 max-w-xl mx-auto font-medium'>
            Seguimiento de mejoras, features y correcciones
          </p>
        </div>

        {/* Timeline */}
        <div className='relative'>
          {/* Vertical Line */}
          <div className='absolute left-3 md:left-9 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/30 via-cyan-400/30 to-transparent' />

          {/* Releases */}
          <div className='space-y-6'>
            {releases.map((release, index) => {
              const isExpanded = expandedVersion === release.version
              const isLatest = index === 0

              return (
                <div key={release.version} className='relative pl-10 md:pl-24'>
                  {/* Timeline Dot */}
                  <div
                    className={`
                    absolute left-0 md:left-6 top-6 w-4 h-4 md:w-5 md:h-5 rounded-full border-2 border-[#050505] z-10
                    ${isLatest ? 'bg-gradient-to-br from-violet-500 to-cyan-400 shadow-[0_0_15px_rgba(124,77,255,0.4)]' : 'bg-white/10'}
                  `}
                  >
                    {isLatest && <div className='absolute inset-0 rounded-full bg-violet-500 animate-ping opacity-50' />}
                  </div>

                  {/* Card */}
                  <div
                    className='relative rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 overflow-hidden transition-all duration-300 hover:bg-white/8 cursor-pointer'
                    onClick={() => toggleVersion(release.version)}
                  >
                    {/* Header */}
                    <div className='p-4 md:p-5'>
                      <div className='flex items-start justify-between'>
                        <div className='flex-1'>
                          <div className='flex items-center gap-2 mb-1'>
                            <h3 className='text-xl md:text-2xl font-black text-white'>v{release.version}</h3>
                            <span
                              className={`px-2 py-0.5 rounded-lg border text-[10px] font-black uppercase tracking-tight ${tagColors[release.tagColor] || tagColors.gray}`}
                            >
                              {release.tag}
                            </span>
                          </div>
                          <div className='flex items-center gap-1.5 text-white/40 text-[10px] font-bold uppercase tracking-widest'>
                            <Calendar size={12} />
                            <span>{new Date(release.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                          </div>
                        </div>

                        <button
                          className={`p-2 rounded-xl bg-white/5 transition-all duration-300 ${isExpanded ? 'rotate-180 bg-white/10' : ''}`}
                        >
                          <ChevronDown size={18} className='text-white/50' />
                        </button>
                      </div>
                    </div>

                    {/* Changelog Content */}
                    <div
                      className={`
                      overflow-hidden transition-all duration-500
                      ${isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}
                    `}
                    >
                      <div className='px-5 pb-5 space-y-5 border-t border-white/5 pt-5'>
                        {/* Changelog Items */}
                        {release.changelog && release.changelog.length > 0 && (
                          <div>
                            <div className='flex items-center gap-2 mb-3 px-1'>
                              <Package size={14} className='text-violet-400' />
                              <h4 className='text-[10px] font-black uppercase tracking-widest text-white/50'>Cambios</h4>
                            </div>
                            <ul className='space-y-2 px-1'>
                              {release.changelog.map((item, i) => (
                                <li key={i} className='flex items-start gap-3 text-white/60 text-xs font-medium'>
                                  <CheckCircle2 size={14} className='text-cyan-400 mt-0.5 shrink-0 opacity-50' />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Features */}
                        {release.features && release.features.length > 0 && (
                          <div>
                            <div className='flex items-center gap-2 mb-3 px-1'>
                              <Package size={14} className='text-emerald-400' />
                              <h4 className='text-[10px] font-black uppercase tracking-widest text-white/50'>Novedades</h4>
                            </div>
                            <ul className='space-y-2 px-1'>
                              {release.features.map((item, i) => (
                                <li key={i} className='flex items-start gap-3 text-white/60 text-xs font-medium'>
                                  <CheckCircle2 size={14} className='text-emerald-400 mt-0.5 shrink-0 opacity-50' />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
