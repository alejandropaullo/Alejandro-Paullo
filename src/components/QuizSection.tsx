import { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_MODULES } from '../data/educaticData';
import { calculateQuizResult } from '../utils/educaticLogic';

export function QuizSection() {
  const [selectedModuleId, setSelectedModuleId] = useState(QUIZ_MODULES[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const activeModule =
    QUIZ_MODULES.find((mod) => mod.id === selectedModuleId) ?? QUIZ_MODULES[0];

  const answeredCount = activeModule.questions.filter(
    (q) => typeof answers[q.id] === 'number'
  ).length;
  const allAnswered = answeredCount === activeModule.questions.length;
  const quizResult = calculateQuizResult(activeModule.questions, answers);

  function selectModule(moduleId: string) {
    setSelectedModuleId(moduleId);
    setAnswers({});
    setSubmitted(false);
  }

  function handleOptionSelect(questionId: string, optionIdx: number) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  }

  function handleReset() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <section id="evaluaciones" className="scroll-mt-16 border-b border-sky-100 bg-[#F8FBFF]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0284C7]">
              Cuestionarios con resultados automáticos
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
              Evaluaciones interactivas
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Selecciona un módulo, responde las preguntas y obtén tu calificación inmediata junto
              con la explicación de cada respuesta.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Seleccionar cuestionario"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-sky-100 bg-white p-1.5 w-fit"
          >
            {QUIZ_MODULES.map((mod, idx) => {
              const active = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectModule(mod.id)}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#1D4ED8] text-white'
                      : 'text-slate-600 hover:bg-sky-50 hover:text-[#1D4ED8]'
                  }`}
                >
                  Módulo {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-sky-100 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sky-100 pb-5">
            <div>
              <h3 className="text-xl font-bold text-[#0F172A]">{activeModule.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{activeModule.subtitle}</p>
            </div>
            <div className="text-right text-xs font-medium text-slate-500 tabular-nums">
              <p>
                {answeredCount} de {activeModule.questions.length} respondidas
              </p>
              <p className="mt-0.5 text-[#0284C7]">
                Duración estimada: {activeModule.estimatedMinutes} min
              </p>
            </div>
          </div>

          {submitted ? (
            <div className="mt-6">
              <div className="flex flex-col gap-4 rounded-xl bg-[#F8FBFF] p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1D4ED8] text-white">
                    <Award className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0284C7]">
                      Resultado automático · {quizResult.performanceLabel}
                    </p>
                    <p className="mt-1 text-2xl font-bold text-[#0F172A] tabular-nums">
                      {quizResult.correctCount} de {quizResult.totalQuestions} aciertos (
                      {quizResult.percentage}%)
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-sky-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#1E40AF] hover:bg-sky-50"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Reintentar cuestionario
                </button>
              </div>

              <div className="mt-6 divide-y divide-sky-100">
                {quizResult.breakdown.map((item, idx) => {
                  const questionObj = activeModule.questions[idx];
                  return (
                    <div key={item.questionId} className="py-5 first:pt-2 last:pb-1">
                      <div className="flex items-start gap-3">
                        {item.isCorrect ? (
                          <CheckCircle2
                            className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]"
                            aria-hidden="true"
                          />
                        ) : (
                          <XCircle
                            className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
                            aria-hidden="true"
                          />
                        )}
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                            <span className="font-mono text-slate-500 tabular-nums">
                              Pregunta {idx + 1}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className={item.isCorrect ? 'text-[#0284C7]' : 'text-amber-700'}>
                              {item.isCorrect ? 'Respuesta correcta' : 'Requiere repaso'}
                            </span>
                          </div>
                          <p className="mt-1 text-base font-semibold text-[#0F172A]">
                            {item.prompt}
                          </p>
                          {!item.isCorrect && (
                            <p className="mt-2 text-sm text-slate-700">
                              Respuesta correcta:{' '}
                              <span className="font-semibold text-[#1E40AF]">
                                {questionObj.options[item.correctIndex]}
                              </span>
                            </p>
                          )}
                          <p className="mt-2 text-sm text-slate-600">{item.explanation}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mt-6 divide-y divide-sky-100">
              {activeModule.questions.map((question, qIndex) => (
                <fieldset key={question.id} className="py-6 first:pt-2">
                  <legend className="text-base font-semibold text-[#0F172A]">
                    <span className="mr-2 font-mono text-sm text-[#0284C7] tabular-nums">
                      0{qIndex + 1}.
                    </span>
                    {question.prompt}
                  </legend>

                  <div className="mt-4 grid grid-cols-1 gap-2.5">
                    {question.options.map((option, optIdx) => {
                      const selected = answers[question.id] === optIdx;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleOptionSelect(question.id, optIdx)}
                          aria-pressed={selected}
                          className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                            selected
                              ? 'border-[#1D4ED8] bg-white font-medium text-[#1E40AF] ring-2 ring-sky-200'
                              : 'border-sky-100 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50/50'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono text-xs ${
                              selected
                                ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                                : 'border-slate-300 text-slate-500'
                            }`}
                          >
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{option}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-sky-100 pt-5">
                <p className="text-sm text-slate-600">
                  {allAnswered
                    ? 'Todas las preguntas están respondidas. Ya puedes obtener tu calificación.'
                    : 'Responde todas las preguntas para calcular tu puntaje automático.'}
                </p>

                <button
                  type="button"
                  disabled={!allAnswered}
                  onClick={() => setSubmitted(true)}
                  className="rounded-lg bg-[#1D4ED8] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
                >
                  Calificar evaluación
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
