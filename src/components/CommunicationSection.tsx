import { FormEvent, useState } from 'react';
import {
  Hand,
  MessageSquare,
  Mic,
  MicOff,
  MonitorUp,
  Send,
  Video,
  VideoOff,
} from 'lucide-react';
import {
  ChatMessage,
  INITIAL_CHAT_MESSAGES,
  VIDEOCONFERENCE_IMAGE,
} from '../data/educaticData';
import { validateChatMessage } from '../utils/educaticLogic';

export function CommunicationSection() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState<'Estudiante' | 'Docente'>('Estudiante');
  const [topic, setTopic] = useState('Aula Virtual');
  const [messageText, setMessageText] = useState('');
  const [chatErrors, setChatErrors] = useState<Record<string, string>>({});

  // Interactive videoconference room state
  const [inCall, setInCall] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [handRaised, setHandRaised] = useState(false);
  const [sharingScreen, setSharingScreen] = useState(false);

  function handleSendMessage(e: FormEvent) {
    e.preventDefault();
    const validation = validateChatMessage({ author, message: messageText });
    if (!validation.valid) {
      setChatErrors(validation.errors);
      return;
    }

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');

    const nextMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      author: author.trim(),
      role,
      topic,
      message: messageText.trim(),
      timestamp: `${hh}:${mm}`,
    };

    setMessages((prev) => [...prev, nextMsg]);
    setMessageText('');
    setChatErrors({});
  }

  return (
    <section id="comunicacion" className="scroll-mt-16 border-b border-sky-100 bg-[#F8FBFF]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0284C7]">
            Videoconferencia y diálogo académico
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
            Comunicación digital
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Conéctate a tutorías en vivo mediante videoconferencia y participa en el foro de dudas
            para compartir opiniones con tu clase.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Videoconference Simulator Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-sky-100 bg-white p-6 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[#0F172A]">
                  Sala de Videoconferencia EducaTIC
                </h3>
                <span className="text-xs font-semibold text-[#0284C7]">
                  {inCall ? 'Conectado en sala' : 'Sala disponible'}
                </span>
              </div>

              <div className="relative mt-4 aspect-video overflow-hidden rounded-xl border border-sky-100 bg-[#0F172A]">
                {camOn || !inCall ? (
                  <img
                    src={VIDEOCONFERENCE_IMAGE}
                    alt="Docente transmitiendo clase interactiva por videoconferencia"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover transition-opacity duration-200 ${
                      inCall ? 'opacity-100' : 'opacity-80'
                    }`}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-slate-900 text-sky-100">
                    <VideoOff className="h-10 w-10 text-sky-400" aria-hidden="true" />
                    <p className="mt-2 text-sm font-medium">Tu cámara está desactivada</p>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white">
                    <span className="font-medium">
                      Prof. Sofía Méndez · Tutoría de Herramientas Digitales
                    </span>
                    <span className="font-mono text-sky-200">
                      {inCall
                        ? `${micOn ? 'Audio activo' : 'Silenciado'}${
                            sharingScreen ? ' · Compartiendo pantalla' : ''
                          }${handRaised ? ' · Mano levantada' : ''}`
                        : 'Martes y Jueves · 16:00 h'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setInCall((prev) => !prev)}
                  className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    inCall
                      ? 'bg-slate-900 text-white hover:bg-slate-800'
                      : 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]'
                  }`}
                >
                  <Video className="h-4 w-4" aria-hidden="true" />
                  {inCall ? 'Salir de la sesión' : 'Unirse a la sesión'}
                </button>

                <button
                  type="button"
                  onClick={() => setMicOn((prev) => !prev)}
                  aria-pressed={!micOn}
                  aria-label={micOn ? 'Silenciar micrófono' : 'Activar micrófono'}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-[#1E40AF] hover:bg-sky-100"
                >
                  {micOn ? (
                    <Mic className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <MicOff className="h-4 w-4" aria-hidden="true" />
                  )}
                  {micOn ? 'Micrófono' : 'Silenciado'}
                </button>

                <button
                  type="button"
                  onClick={() => setCamOn((prev) => !prev)}
                  aria-pressed={!camOn}
                  aria-label={camOn ? 'Apagar cámara' : 'Encender cámara'}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-[#1E40AF] hover:bg-sky-100"
                >
                  {camOn ? (
                    <Video className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <VideoOff className="h-4 w-4" aria-hidden="true" />
                  )}
                  Cámara
                </button>

                <button
                  type="button"
                  onClick={() => setSharingScreen((prev) => !prev)}
                  aria-pressed={sharingScreen}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    sharingScreen
                      ? 'border-[#0284C7] bg-[#0284C7] text-white'
                      : 'border-sky-200 bg-white text-slate-700 hover:bg-sky-50'
                  }`}
                >
                  <MonitorUp className="h-4 w-4" aria-hidden="true" />
                  Pantalla
                </button>

                <button
                  type="button"
                  onClick={() => setHandRaised((prev) => !prev)}
                  aria-pressed={handRaised}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    handRaised
                      ? 'border-[#0284C7] bg-[#0284C7] text-white'
                      : 'border-sky-200 bg-white text-slate-700 hover:bg-sky-50'
                  }`}
                >
                  <Hand className="h-4 w-4" aria-hidden="true" />
                  Levantar mano
                </button>
              </div>
            </div>

            <div className="mt-6 border-t border-sky-100 pt-4">
              <p className="text-xs font-semibold text-[#0F172A]">Próximas sesiones en vivo</p>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="rounded-lg bg-[#F8FBFF] p-3 text-xs text-slate-600">
                  <p className="font-semibold text-[#1E40AF]">Taller: Infografías en Canva</p>
                  <p className="mt-0.5 tabular-nums">Martes · 10:00 a 11:00 h</p>
                </div>
                <div className="rounded-lg bg-[#F8FBFF] p-3 text-xs text-slate-600">
                  <p className="font-semibold text-[#1E40AF]">Dudas: Trabajo en Google Drive</p>
                  <p className="mt-0.5 tabular-nums">Jueves · 16:00 a 17:00 h</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Q&A Forum & Chat */}
          <div className="flex flex-col justify-between rounded-2xl border border-sky-100 bg-white p-6 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-[#0F172A]">Foro de preguntas y opiniones</h3>
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {messages.length} mensajes
                </span>
              </div>

              <div
                aria-live="polite"
                className="mt-4 max-h-72 divide-y divide-sky-100 overflow-y-auto pr-1"
              >
                {messages.map((msg) => (
                  <div key={msg.id} className="py-3.5 first:pt-1 last:pb-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#0F172A]">{msg.author}</span>
                        <span aria-hidden="true" className="text-slate-400">
                          ·
                        </span>
                        <span className="font-medium text-[#0284C7]">{msg.role}</span>
                        <span aria-hidden="true" className="text-slate-400">
                          ·
                        </span>
                        <span className="text-slate-500">{msg.topic}</span>
                      </div>
                      <span className="font-mono text-slate-400 tabular-nums">{msg.timestamp}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{msg.message}</p>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSendMessage}
              noValidate
              className="mt-5 space-y-3 border-t border-sky-100 pt-4"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label htmlFor="chat-author" className="block text-xs font-medium text-[#0F172A]">
                    Tu nombre
                  </label>
                  <input
                    id="chat-author"
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Ej. Ana Morales"
                    className="mt-1 w-full rounded-lg border border-sky-200 bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                  {chatErrors.author && (
                    <p className="mt-1 text-xs text-red-700">{chatErrors.author}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="chat-role" className="block text-xs font-medium text-[#0F172A]">
                    Perfil
                  </label>
                  <select
                    id="chat-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value as 'Estudiante' | 'Docente')}
                    className="mt-1 w-full rounded-lg border border-sky-200 bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-200"
                  >
                    <option value="Estudiante">Estudiante</option>
                    <option value="Docente">Docente</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="chat-topic" className="block text-xs font-medium text-[#0F172A]">
                    Tema
                  </label>
                  <select
                    id="chat-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-sky-200 bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-200"
                  >
                    <option value="Aula Virtual">Aula Virtual</option>
                    <option value="Recursos">Recursos</option>
                    <option value="Herramientas TIC">Herramientas TIC</option>
                    <option value="Evaluaciones">Evaluaciones</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="chat-message" className="block text-xs font-medium text-[#0F172A]">
                  Pregunta u opinión
                </label>
                <div className="mt-1 flex gap-2">
                  <input
                    id="chat-message"
                    type="text"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Escribe una duda sobre la clase o comparte tu opinión..."
                    className="min-w-0 flex-1 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Enviar
                  </button>
                </div>
                {chatErrors.message && (
                  <p className="mt-1 text-xs text-red-700">{chatErrors.message}</p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
