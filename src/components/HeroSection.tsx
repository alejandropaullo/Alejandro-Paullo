import {
  ArrowRight,
  Cloud,
  FileCheck2,
  Globe,
  PlaySquare,
  ClipboardList,
  Video,
} from 'lucide-react';
import { HERO_IMAGE, TIC_INTEGRATION_PILLARS } from '../data/educaticData';

const PILLAR_ICONS: Record<string, typeof Globe> = {
  internet: Globe,
  multimedia: PlaySquare,
  videoconferencia: Video,
  nube: Cloud,
  formularios: ClipboardList,
  cuestionarios: FileCheck2,
};

export function HeroSection() {
  return (
    <section id="inicio" className="scroll-mt-16 border-b border-sky-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold tracking-wide text-[#0284C7]">
              Plataforma educativa de Tecnologías de la Información y Comunicación
            </p>
            <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
              EducaTIC: Aprende, Conecta e Innova
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Un entorno digital diseñado para que estudiantes y docentes transformen el estudio
              diario mediante videos interactivos, guías en la nube, salas de videoconferencia y
              evaluaciones automáticas accesibles desde cualquier dispositivo.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#recursos"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                Explorar Recursos
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#aula-virtual"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-sky-200 bg-sky-50/70 px-5 py-3 text-sm font-semibold text-[#1E40AF] transition-colors duration-150 hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                Ir al Aula Virtual
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-sky-100 pt-6">
              <div>
                <p className="font-mono text-2xl font-semibold text-[#1D4ED8] tabular-nums">6</p>
                <p className="mt-1 text-xs font-medium text-slate-600">Tecnologías TIC integradas</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-[#1D4ED8] tabular-nums">100%</p>
                <p className="mt-1 text-xs font-medium text-slate-600">Adaptable a móvil y PC</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-[#1D4ED8] tabular-nums">24/7</p>
                <p className="mt-1 text-xs font-medium text-slate-600">Acceso en la nube</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50 to-blue-100">
              <img
                src={HERO_IMAGE}
                alt="Estudiantes colaborando con computadoras portátiles y tabletas en un aula digital luminosa"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover lg:h-full"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-sky-100 pt-12">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Cómo aplicamos las TIC en tu aprendizaje
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Cada módulo de EducaTIC integra una tecnología esencial para demostrar su impacto real
              en el acceso a la educación y la colaboración digital.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TIC_INTEGRATION_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] ?? Globe;
              return (
                <div
                  key={pillar.id}
                  className="flex flex-col justify-between rounded-xl border border-sky-100 bg-[#F8FBFF] p-5 transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#0284C7] tabular-nums">
                        {pillar.index}.
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-100 text-[#1D4ED8]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-[#0F172A]">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>

                  <a
                    href={pillar.sectionTarget}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] hover:underline hover:underline-offset-4"
                  >
                    {pillar.actionLabel}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
