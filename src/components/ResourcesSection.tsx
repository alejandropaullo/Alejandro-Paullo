import { useEffect, useState } from 'react';
import {
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Search,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { EducationalResource, INITIAL_RESOURCES } from '../data/educaticData';
import { filterResources, ResourceFilter } from '../utils/educaticLogic';

const FILTER_OPTIONS: { value: ResourceFilter; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'video', label: 'Videos' },
  { value: 'pdf', label: 'Documentos PDF' },
  { value: 'infografia', label: 'Infografías' },
  { value: 'imagen', label: 'Imágenes' },
];

const TYPE_LABELS: Record<EducationalResource['type'], string> = {
  video: 'Video educativo',
  pdf: 'Documento PDF',
  infografia: 'Infografía',
  imagen: 'Imagen didáctica',
};

const ACTION_LABELS: Record<EducationalResource['type'], string> = {
  video: 'Reproducir video',
  pdf: 'Leer documento',
  infografia: 'Explorar infografía',
  imagen: 'Ampliar imagen',
};

export function ResourcesSection() {
  const [activeFilter, setActiveFilter] = useState<ResourceFilter>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedResource, setSelectedResource] = useState<EducationalResource | null>(null);

  // Interactive video player state inside modal
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(12);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);

  const visibleResources = filterResources(INITIAL_RESOURCES, activeFilter, searchQuery);

  useEffect(() => {
    if (!selectedResource || selectedResource.type !== 'video' || !isPlaying) return;
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 100;
        }
        const next = prev + 2;
        if (next >= 66) setActiveChapterIdx(2);
        else if (next >= 33) setActiveChapterIdx(1);
        return next;
      });
    }, 350);
    return () => window.clearInterval(interval);
  }, [selectedResource, isPlaying]);

  useEffect(() => {
    if (!selectedResource) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setSelectedResource(null);
        setIsPlaying(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedResource]);

  function openResource(resource: EducationalResource) {
    setSelectedResource(resource);
    setIsPlaying(false);
    setProgress(0);
    setActiveChapterIdx(0);
  }

  function handleDownloadGuide(resource: EducationalResource) {
    const lines = [
      `EducaTIC - Material Educativo`,
      `Título: ${resource.title}`,
      `Autor: ${resource.author}`,
      `Categoría: ${resource.category}`,
      ``,
      `Resumen:`,
      resource.summary,
      ``,
      `Puntos clave:`,
      ...resource.highlights.map((h) => `- ${h}`),
      ...(resource.documentContent
        ? ['', 'Contenido de estudio:', ...resource.documentContent]
        : []),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${resource.id}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function renderTypeIcon(type: EducationalResource['type']) {
    if (type === 'video') return <Play className="h-4 w-4" aria-hidden="true" />;
    if (type === 'pdf') return <FileText className="h-4 w-4" aria-hidden="true" />;
    if (type === 'infografia') return <Layers className="h-4 w-4" aria-hidden="true" />;
    return <ImageIcon className="h-4 w-4" aria-hidden="true" />;
  }

  return (
    <section id="recursos" className="scroll-mt-16 border-b border-sky-100 bg-[#F8FBFF]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0284C7]">Biblioteca multimedia en la nube</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
              Recursos educativos
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Consulta videos explicativos por capítulos, documentos PDF descargables, láminas
              ilustradas e infografías interactivas.
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="resource-search" className="sr-only">
              Buscar recursos educativos
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="resource-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar tema, autor o formato..."
                className="w-full rounded-lg border border-sky-200 bg-white py-2.5 pl-10 pr-4 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-200"
              />
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar recursos por tipo"
          className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl border border-sky-100 bg-white p-1.5 w-fit"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = activeFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(option.value)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                  active
                    ? 'bg-[#1D4ED8] text-white'
                    : 'text-slate-600 hover:bg-sky-50 hover:text-[#1D4ED8]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {visibleResources.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-sky-100 bg-white p-10 text-center">
            <BookOpen className="mx-auto h-8 w-8 text-[#0284C7]" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-semibold text-[#0F172A]">
              No se encontraron recursos con ese filtro
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Prueba otra palabra clave o regresa a la vista de todos los recursos.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('todos');
                setSearchQuery('');
              }}
              className="mt-4 rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E40AF]"
            >
              Mostrar todos los recursos
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleResources.map((resource) => (
              <article
                key={resource.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-sky-100 bg-white transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-sky-50 to-blue-100">
                  <img
                    src={resource.imageUrl}
                    alt={resource.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="inline-flex items-center gap-1 text-[#0284C7]">
                        {renderTypeIcon(resource.type)}
                        {TYPE_LABELS[resource.type]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{resource.durationOrSize}</span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-semibold leading-snug text-[#0F172A]">
                      {resource.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{resource.summary}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-sky-100 pt-4">
                    <button
                      type="button"
                      onClick={() => openResource(resource)}
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                    >
                      {renderTypeIcon(resource.type)}
                      {ACTION_LABELS[resource.type]}
                    </button>

                    <a
                      href={resource.cloudUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#0284C7] hover:text-[#1D4ED8] hover:underline"
                    >
                      Nube
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {selectedResource && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resource-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-sky-100 bg-white shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-sky-100 px-6 py-4">
              <div>
                <p className="text-xs font-semibold text-[#0284C7]">
                  {TYPE_LABELS[selectedResource.type]} · {selectedResource.author}
                </p>
                <h3 id="resource-modal-title" className="mt-1 text-xl font-bold text-[#0F172A]">
                  {selectedResource.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedResource(null);
                  setIsPlaying(false);
                }}
                aria-label="Cerrar vista previa del recurso"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sky-100 text-slate-500 hover:bg-sky-50 hover:text-[#0F172A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {selectedResource.type === 'video' && (
                <div>
                  <div className="relative aspect-video overflow-hidden rounded-xl border border-sky-100 bg-[#0F172A]">
                    <img
                      src={selectedResource.imageUrl}
                      alt={selectedResource.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      {selectedResource.chapters && (
                        <p className="mb-2 text-xs font-medium text-sky-200">
                          Capítulo activo: {selectedResource.chapters[activeChapterIdx]?.title}
                        </p>
                      )}
                      <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-white/25">
                        <div
                          className="h-full bg-[#38BDF8] transition-all duration-200"
                          style={{ width: `${progress}%` }}
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setIsPlaying((prev) => !prev)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0369A1]"
                          >
                            {isPlaying ? (
                              <>
                                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                                Pausar
                              </>
                            ) : (
                              <>
                                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                                {progress > 0 && progress < 100 ? 'Continuar' : 'Reproducir'}
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setProgress(0);
                              setActiveChapterIdx(0);
                              setIsPlaying(false);
                            }}
                            aria-label="Reiniciar video"
                            className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-white/25"
                          >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            Reiniciar
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsMuted((m) => !m)}
                            aria-label={isMuted ? 'Activar audio' : 'Silenciar audio'}
                            className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-white/25"
                          >
                            {isMuted ? (
                              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            {isMuted ? 'Silenciado' : 'Audio'}
                          </button>
                        </div>

                        <span className="font-mono text-xs text-sky-100 tabular-nums">
                          {progress}% · {selectedResource.durationOrSize}
                        </span>
                      </div>
                    </div>
                  </div>

                  {selectedResource.chapters && (
                    <div className="mt-5">
                      <h4 className="text-sm font-semibold text-[#0F172A]">
                        Capítulos interactivos de la lección
                      </h4>
                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {selectedResource.chapters.map((chapter, idx) => (
                          <button
                            key={chapter.time}
                            type="button"
                            onClick={() => {
                              setActiveChapterIdx(idx);
                              setProgress(idx * 33 + 5);
                              setIsPlaying(true);
                            }}
                            className={`rounded-xl border p-3 text-left transition-colors ${
                              activeChapterIdx === idx
                                ? 'border-[#0284C7] bg-sky-50'
                                : 'border-sky-100 bg-white hover:bg-sky-50/50'
                            }`}
                          >
                            <span className="font-mono text-xs font-semibold text-[#0284C7] tabular-nums">
                              {chapter.time}
                            </span>
                            <p className="mt-1 text-xs font-semibold text-[#0F172A]">
                              {chapter.title}
                            </p>
                            <p className="mt-1 text-xs text-slate-600">{chapter.note}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {(selectedResource.type === 'imagen' || selectedResource.type === 'infografia') && (
                <div className="overflow-hidden rounded-xl border border-sky-100 bg-[#F8FBFF]">
                  <img
                    src={selectedResource.imageUrl}
                    alt={selectedResource.title}
                    referrerPolicy="no-referrer"
                    className="max-h-[420px] w-full object-contain"
                  />
                </div>
              )}

              {selectedResource.type === 'pdf' && selectedResource.documentContent && (
                <div className="rounded-xl border border-sky-100 bg-[#F8FBFF] p-5">
                  <div className="flex items-center justify-between border-b border-sky-100 pb-3">
                    <span className="text-xs font-semibold text-[#1E40AF]">
                      Vista previa del documento de estudio
                    </span>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {selectedResource.durationOrSize}
                    </span>
                  </div>
                  <div className="mt-4 space-y-3">
                    {selectedResource.documentContent.map((paragraph, index) => (
                      <p key={index} className="text-sm leading-relaxed text-slate-700">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5">
                <h4 className="text-sm font-semibold text-[#0F172A]">Aprendizajes clave</h4>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                  {selectedResource.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284C7]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-sky-100 pt-4">
                <button
                  type="button"
                  onClick={() => handleDownloadGuide(selectedResource)}
                  className="inline-flex items-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-[#1E40AF] hover:bg-sky-100"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Descargar ficha de estudio
                </button>

                <a
                  href={selectedResource.cloudUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E40AF]"
                >
                  Abrir carpeta en la nube
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
