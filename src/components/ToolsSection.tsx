import {
  ExternalLink,
  Cloud,
  GraduationCap,
  Palette,
  Presentation,
  Trophy,
  Video,
} from 'lucide-react';
import { TIC_TOOLS, TicTool } from '../data/educaticData';

const TOOL_ICONS: Record<TicTool['iconKey'], typeof Cloud> = {
  drive: Cloud,
  classroom: GraduationCap,
  canva: Palette,
  meet: Video,
  kahoot: Trophy,
  genially: Presentation,
};

export function ToolsSection() {
  return (
    <section id="herramientas" className="scroll-mt-16 border-b border-sky-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0284C7]">Ecosistema digital conectado</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">Herramientas TIC</h2>
          <p className="mt-2 text-base text-slate-600">
            Accede directamente a las plataformas en la nube más utilizadas para almacenar archivos,
            diseñar material visual y colaborar en tiempo real.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TIC_TOOLS.map((tool) => {
            const Icon = TOOL_ICONS[tool.iconKey] ?? Cloud;
            return (
              <article
                key={tool.id}
                className="flex flex-col justify-between rounded-2xl border border-sky-100 bg-[#F8FBFF] p-6 transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-sky-100 text-[#1D4ED8]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-[#0284C7]">{tool.category}</span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[#0F172A]">{tool.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{tool.description}</p>
                  <p className="mt-3 text-xs font-medium text-slate-500">
                    Uso sugerido: {tool.useCase}
                  </p>
                </div>

                <div className="mt-5 border-t border-sky-100 pt-4">
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] hover:underline hover:underline-offset-4"
                  >
                    Abrir {tool.name}
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
