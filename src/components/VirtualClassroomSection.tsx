import { FormEvent, useState } from 'react';
import { CheckCircle2, Circle, Download, PlusCircle } from 'lucide-react';
import { ActivityType, INITIAL_ACTIVITIES, VirtualActivity } from '../data/educaticData';
import { calculateCourseProgress, validateActivityForm } from '../utils/educaticLogic';

const ACTIVITY_FILTERS: ('Todas' | ActivityType)[] = [
  'Todas',
  'Actividad',
  'Ejercicio',
  'Material',
];

export function VirtualClassroomSection() {
  const [activities, setActivities] = useState<VirtualActivity[]>(INITIAL_ACTIVITIES);
  const [filterType, setFilterType] = useState<'Todas' | ActivityType>('Todas');

  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [type, setType] = useState<ActivityType>('Actividad');
  const [dueDate, setDueDate] = useState('22 Dic 2026');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [publishedNotice, setPublishedNotice] = useState('');

  const progress = calculateCourseProgress(activities);
  const visibleActivities =
    filterType === 'Todas'
      ? activities
      : activities.filter((item) => item.type === filterType);

  function toggleActivity(id: string) {
    setActivities((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  }

  function handleDownloadAttachment(activity: VirtualActivity) {
    const content = [
      `EducaTIC - Aula Virtual`,
      `Tipo: ${activity.type}`,
      `Asignatura: ${activity.subject}`,
      `Título: ${activity.title}`,
      `Fecha límite: ${activity.dueDate}`,
      ``,
      `Instrucciones:`,
      activity.description,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activity.attachmentName.replace(/\.[^.]+$/, '.txt');
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function handlePublish(e: FormEvent) {
    e.preventDefault();
    const validation = validateActivityForm({ title, subject, type, description });
    if (!validation.valid) {
      setErrors(validation.errors);
      setPublishedNotice('');
      return;
    }

    const newActivity: VirtualActivity = {
      id: `act-${Date.now()}`,
      title: title.trim(),
      type,
      subject: subject.trim(),
      dueDate: dueDate.trim() || 'Por definir',
      description: description.trim(),
      attachmentName: `${title.trim().toLowerCase().replace(/\s+/g, '_')}.txt`,
      completed: false,
    };

    setActivities((prev) => [newActivity, ...prev]);
    setTitle('');
    setSubject('');
    setDescription('');
    setErrors({});
    setPublishedNotice(`Se publicó "${newActivity.title}" en el Aula Virtual.`);
  }

  return (
    <section id="aula-virtual" className="scroll-mt-16 border-b border-sky-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0284C7]">Gestión de actividades y tareas</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">Aula virtual</h2>
            <p className="mt-2 text-base text-slate-600">
              Consulta ejercicios pendientes, descarga materiales de clase, marca tu avance y publica
              nuevas propuestas educativas para el grupo.
            </p>
          </div>

          <div className="w-full rounded-xl border border-sky-100 bg-[#F8FBFF] p-4 lg:w-80">
            <div className="flex items-center justify-between text-sm font-semibold text-[#0F172A]">
              <span>Tu progreso del módulo</span>
              <span className="font-mono text-[#1D4ED8] tabular-nums">{progress.percentage}%</span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-sky-100">
              <div
                className="h-full bg-[#1D4ED8] transition-all duration-200"
                style={{ width: `${progress.percentage}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-600 tabular-nums">
              {progress.completed} de {progress.total} actividades completadas
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div
              role="tablist"
              aria-label="Filtrar actividades del aula virtual"
              className="mb-5 flex flex-wrap items-center gap-1.5 rounded-xl border border-sky-100 bg-[#F8FBFF] p-1.5 w-fit"
            >
              {ACTIVITY_FILTERS.map((tab) => {
                const active = filterType === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilterType(tab)}
                    className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#1D4ED8] text-white'
                        : 'text-slate-600 hover:bg-white hover:text-[#1D4ED8]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="space-y-4">
              {visibleActivities.map((activity) => (
                <article
                  key={activity.id}
                  className="rounded-2xl border border-sky-100 bg-white p-5 transition-colors hover:border-sky-200"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                        <span className="font-semibold text-[#0284C7]">{activity.type}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activity.subject}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">Entrega: {activity.dueDate}</span>
                      </div>

                      <h3 className="mt-2 text-lg font-semibold text-[#0F172A]">
                        {activity.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {activity.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleActivity(activity.id)}
                      aria-pressed={activity.completed}
                      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        activity.completed
                          ? 'border-sky-200 bg-sky-50 text-[#1E40AF]'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-sky-50 hover:text-[#1D4ED8]'
                      }`}
                    >
                      {activity.completed ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                          Completada
                        </>
                      ) : (
                        <>
                          <Circle className="h-4 w-4 text-slate-400" aria-hidden="true" />
                          Marcar lista
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-sky-100 pt-3.5">
                    <span className="font-mono text-xs text-slate-500">
                      Adjunto: {activity.attachmentName}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleDownloadAttachment(activity)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      Descargar material
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-sky-100 bg-[#F8FBFF] p-6">
              <div className="flex items-center gap-2 text-[#1E40AF]">
                <PlusCircle className="h-5 w-5" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#0F172A]">Publicar nueva actividad</h3>
              </div>
              <p className="mt-1.5 text-sm text-slate-600">
                Agrega ejercicios, tareas colaborativas o materiales de estudio al muro del aula.
              </p>

              <form onSubmit={handlePublish} noValidate className="mt-5 space-y-4">
                <div>
                  <label htmlFor="act-title" className="block text-sm font-medium text-[#0F172A]">
                    Título de la actividad
                  </label>
                  <input
                    id="act-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ej. Taller de presentaciones en Canva"
                    className="mt-1.5 w-full rounded-lg border border-sky-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                  {errors.title && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.title}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="act-type" className="block text-sm font-medium text-[#0F172A]">
                      Categoría
                    </label>
                    <select
                      id="act-type"
                      value={type}
                      onChange={(e) => setType(e.target.value as ActivityType)}
                      className="mt-1.5 w-full rounded-lg border border-sky-200 bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-200"
                    >
                      <option value="Actividad">Actividad</option>
                      <option value="Ejercicio">Ejercicio</option>
                      <option value="Material">Material</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="act-due" className="block text-sm font-medium text-[#0F172A]">
                      Fecha de entrega
                    </label>
                    <input
                      id="act-due"
                      type="text"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      placeholder="22 Dic 2026"
                      className="mt-1.5 w-full rounded-lg border border-sky-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-200"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="act-subject" className="block text-sm font-medium text-[#0F172A]">
                    Asignatura o módulo
                  </label>
                  <input
                    id="act-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Ej. Competencias Digitales"
                    className="mt-1.5 w-full rounded-lg border border-sky-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="act-desc" className="block text-sm font-medium text-[#0F172A]">
                    Instrucciones y objetivos
                  </label>
                  <textarea
                    id="act-desc"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe paso a paso lo que debe realizar el estudiante..."
                    className="mt-1.5 w-full rounded-lg border border-sky-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                  {errors.description && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.description}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                >
                  Publicar en Aula Virtual
                </button>

                {publishedNotice && (
                  <p
                    role="status"
                    className="rounded-lg border border-sky-200 bg-white px-3.5 py-2.5 text-xs font-medium text-[#1E40AF]"
                  >
                    {publishedNotice}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
