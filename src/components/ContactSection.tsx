import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { ContactSubmission } from '../data/educaticData';
import { validateContactForm } from '../utils/educaticLogic';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Sugerencia de recurso');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [lastSubmitted, setLastSubmitted] = useState<ContactSubmission | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validateContactForm({ name, email, topic, message });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const entry: ContactSubmission = {
      id: `TIC-${String(submissions.length + 101)}`,
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
      submittedAt: new Date().toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setSubmissions((prev) => [entry, ...prev]);
    setLastSubmitted(entry);
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
  }

  return (
    <section id="contacto" className="scroll-mt-16 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#0284C7]">
              Formularios digitales y mejora continua
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">Contacto</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              ¿Tienes dudas sobre alguna herramienta TIC, deseas proponer un nuevo video o enviar
              una sugerencia para el Aula Virtual? Escríbenos mediante este formulario digital.
            </p>

            <div className="mt-8 space-y-4 border-t border-sky-100 pt-6 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0F172A]">Coordinación Académica TIC</p>
                  <p className="mt-0.5">contacto@educatic.edu</p>
                </div>
              </div>
              {submissions.length > 0 && (
                <p className="text-xs font-medium text-[#0284C7] tabular-nums">
                  Consultas enviadas en esta sesión: {submissions.length}
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-sky-100 bg-[#F8FBFF] p-6 sm:p-8">
              {lastSubmitted ? (
                <div role="status" className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#0284C7]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-[#0F172A]">
                        Mensaje enviado correctamente
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        Gracias, {lastSubmitted.name}. Registramos tu consulta con el folio{' '}
                        <span className="font-mono font-semibold text-[#1D4ED8]">
                          {lastSubmitted.id}
                        </span>{' '}
                        a las {lastSubmitted.submittedAt}.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-sky-100 bg-white p-4 text-sm text-slate-700">
                    <p className="text-xs font-semibold text-[#0284C7]">{lastSubmitted.topic}</p>
                    <p className="mt-1">{lastSubmitted.message}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLastSubmitted(null)}
                    className="rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E40AF]"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#0F172A]"
                      >
                        Nombre completo
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Daniel Torres"
                        className="mt-1.5 w-full rounded-lg border border-sky-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-200"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-red-700">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#0F172A]"
                      >
                        Correo electrónico
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="estudiante@institucion.edu"
                        className="mt-1.5 w-full rounded-lg border border-sky-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-200"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-red-700">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-medium text-[#0F172A]"
                    >
                      Motivo de contacto
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-sky-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-200"
                    >
                      <option value="Sugerencia de recurso">Sugerencia de recurso</option>
                      <option value="Consulta sobre el Aula Virtual">
                        Consulta sobre el Aula Virtual
                      </option>
                      <option value="Soporte con herramientas TIC">
                        Soporte con herramientas TIC
                      </option>
                      <option value="Otro comentario">Otro comentario</option>
                    </select>
                    {errors.topic && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.topic}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#0F172A]"
                    >
                      Sugerencia o consulta
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Cuéntanos en qué podemos ayudarte o qué recurso te gustaría ver en EducaTIC..."
                      className="mt-1.5 w-full rounded-lg border border-sky-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-200"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Enviar formulario
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
