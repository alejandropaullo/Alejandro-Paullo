export type ResourceType = 'video' | 'pdf' | 'imagen' | 'infografia';

export interface EducationalResource {
  id: string;
  title: string;
  type: ResourceType;
  category: string;
  durationOrSize: string;
  summary: string;
  author: string;
  imageUrl: string;
  highlights: string[];
  chapters?: { time: string; title: string; note: string }[];
  documentContent?: string[];
  cloudUrl: string;
}

export type ActivityType = 'Actividad' | 'Ejercicio' | 'Material';

export interface VirtualActivity {
  id: string;
  title: string;
  type: ActivityType;
  subject: string;
  dueDate: string;
  description: string;
  attachmentName: string;
  completed: boolean;
}

export interface ChatMessage {
  id: string;
  author: string;
  role: 'Estudiante' | 'Docente';
  topic: string;
  message: string;
  timestamp: string;
}

export interface TicTool {
  id: string;
  name: string;
  category: string;
  description: string;
  useCase: string;
  url: string;
  iconKey: 'drive' | 'classroom' | 'canva' | 'kahoot' | 'meet' | 'genially';
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizModule {
  id: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  questions: QuizQuestion[];
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  submittedAt: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_educatic_classroom_1796232624330.jpg';
export const VIDEOCONFERENCE_IMAGE = '/src/assets/images/virtual_videoconference_preview_1796232623907.jpg';

export const TIC_INTEGRATION_PILLARS = [
  {
    id: 'internet',
    index: '01',
    title: 'Internet para investigar y conectar',
    description:
      'Acceso inmediato a bibliotecas digitales, fuentes académicas verificadas y portales educativos desde cualquier lugar.',
    sectionTarget: '#recursos',
    actionLabel: 'Explorar recursos',
  },
  {
    id: 'multimedia',
    index: '02',
    title: 'Herramientas multimedia interactivas',
    description:
      'Videos explicativos por capítulos, infografías visuales y guías ilustradas que transforman conceptos complejos en aprendizaje claro.',
    sectionTarget: '#recursos',
    actionLabel: 'Ver multimedia',
  },
  {
    id: 'videoconferencia',
    index: '03',
    title: 'Videoconferencias y comunicación digital',
    description:
      'Clases sincrónicas, tutorías en vivo y foros colaborativos para resolver dudas al instante entre estudiantes y docentes.',
    sectionTarget: '#comunicacion',
    actionLabel: 'Ir a sala en vivo',
  },
  {
    id: 'nube',
    index: '04',
    title: 'Almacenamiento en la nube',
    description:
      'Documentos PDF, presentaciones y carpetas compartidas en Google Drive para trabajar en equipo en tiempo real sin perder archivos.',
    sectionTarget: '#herramientas',
    actionLabel: 'Abrir herramientas',
  },
  {
    id: 'formularios',
    index: '05',
    title: 'Formularios digitales estructurados',
    description:
      'Recopilación ágil de entregas, consultas académicas y sugerencias de mejora mediante formularios con validación automática.',
    sectionTarget: '#contacto',
    actionLabel: 'Enviar consulta',
  },
  {
    id: 'cuestionarios',
    index: '06',
    title: 'Cuestionarios con evaluación automática',
    description:
      'Pruebas interactivas con calificación inmediata y explicación detallada de cada respuesta para reforzar tu dominio.',
    sectionTarget: '#evaluaciones',
    actionLabel: 'Tomar evaluación',
  },
];

export const INITIAL_RESOURCES: EducationalResource[] = [
  {
    id: 'res-video-tic',
    title: 'Fundamentos de las TIC en el Aula Moderna',
    type: 'video',
    category: 'Multimedia',
    durationOrSize: '06:45 min',
    summary:
      'Recorrido audiovisual sobre cómo Internet, los entornos virtuales y las plataformas colaborativas potencian el aprendizaje activo.',
    author: 'Prof. Sofía Méndez',
    imageUrl: '/src/assets/images/resource_video_multimedia_1796232623341.jpg',
    highlights: [
      'Uso pedagógico de recursos audiovisuales',
      'Diferencia entre aprendizaje pasivo y dinámico',
      'Buenas prácticas de búsqueda en Internet',
    ],
    chapters: [
      {
        time: '00:00',
        title: '¿Qué son las TIC educativas?',
        note: 'Definición práctica y evolución desde el aula tradicional hasta los entornos digitales híbridos.',
      },
      {
        time: '02:15',
        title: 'Colaboración en la nube y tiempo real',
        note: 'Cómo compartir apuntes, editar presentaciones simultáneamente y organizar carpetas por materia.',
      },
      {
        time: '04:40',
        title: 'Evaluación continua con retroalimentación',
        note: 'Uso de cuestionarios digitales para detectar fortalezas y reforzar temas antes del examen.',
      },
    ],
    cloudUrl: 'https://drive.google.com',
  },
  {
    id: 'res-infografia-ecosistema',
    title: 'Infografía: Ecosistema del Aprendizaje Digital',
    type: 'infografia',
    category: 'Diseño Visual',
    durationOrSize: 'Infografía HD',
    summary:
      'Mapa visual que conecta bibliotecas digitales, streaming educativo, redes de conocimiento y proyectos grupales en la nube.',
    author: 'Equipo EducaTIC',
    imageUrl: '/src/assets/images/resource_infografia_tic_1796232623880.jpg',
    highlights: [
      '4 nodos clave del ecosistema digital',
      'Flujo de datos entre nube y dispositivos',
      'Ideal para repaso rápido antes de clase',
    ],
    cloudUrl: 'https://www.canva.com',
  },
  {
    id: 'res-pdf-nube',
    title: 'Guía Práctica: Trabajo Colaborativo en la Nube (PDF)',
    type: 'pdf',
    category: 'Documentos',
    durationOrSize: '1.8 MB · 12 págs.',
    summary:
      'Manual paso a paso para organizar carpetas en Google Drive, gestionar permisos de lectura/edición y entregar tareas en Classroom.',
    author: 'Prof. Carlos Ramírez',
    imageUrl: '/src/assets/images/resource_cloud_collaboration_1796232624345.jpg',
    highlights: [
      'Estructura recomendada de carpetas por semestre',
      'Control de versiones e historial de cambios',
      'Atajos para comentar y revisar trabajos en equipo',
    ],
    documentContent: [
      '1. Organización de carpetas: Crea una carpeta raíz llamada "Ciclo Escolar" y subcarpetas por cada asignatura con nomenclatura Año-Materia.',
      '2. Permisos seguros: Utiliza "Solo lectura" para material de consulta y "Editor" únicamente para integrantes de tu equipo de proyecto.',
      '3. Sincronización sin conexión: Activa el acceso sin conexión en documentos clave para consultar tus guías aun sin señal de Internet.',
      '4. Entrega formal: Exporta el borrador final en formato PDF antes de subirlo al Aula Virtual para conservar márgenes y tipografía.',
    ],
    cloudUrl: 'https://drive.google.com',
  },
  {
    id: 'res-imagen-aula',
    title: 'Lámina Ilustrada: Dinámicas de Colaboración Híbrida',
    type: 'imagen',
    category: 'Fotografía Educativa',
    durationOrSize: 'Imagen 16:9',
    summary:
      'Escena modelo de trabajo grupal donde estudiantes combinan tabletas, portátiles y apuntes físicos para resolver retos.',
    author: 'Laboratorio Pedagógico',
    imageUrl: '/src/assets/images/hero_educatic_classroom_1796232624330.jpg',
    highlights: [
      'Integración equilibrada de pantallas y cuadernos',
      'Roles rotativos dentro de equipos de proyecto',
      'Espacios luminosos que favorecen la concentración',
    ],
    cloudUrl: 'https://classroom.google.com',
  },
  {
    id: 'res-video-seguridad',
    title: 'Ciudadanía Digital y Seguridad en Internet',
    type: 'video',
    category: 'Multimedia',
    durationOrSize: '05:20 min',
    summary:
      'Lección en video sobre verificación de fuentes confiables, protección de contraseñas y respeto en videoconferencias y foros.',
    author: 'Dra. Lucía Paredes',
    imageUrl: '/src/assets/images/virtual_videoconference_preview_1796232623907.jpg',
    highlights: [
      'Criterios para detectar noticias falsas',
      'Netiqueta en aulas virtuales y chats',
      'Autenticación en dos pasos para cuentas escolares',
    ],
    chapters: [
      {
        time: '00:00',
        title: 'Identidad digital responsable',
        note: 'Todo lo que publicamos y compartimos construye nuestra huella académica y profesional.',
      },
      {
        time: '01:55',
        title: 'Evaluación crítica de fuentes web',
        note: 'Verifica autoría, fecha de actualización, dominio institucional y referencias bibliográficas.',
      },
      {
        time: '03:45',
        title: 'Reglas de oro en videoconferencias',
        note: 'Silenciar el micrófono al entrar, usar el chat para turnos de palabra y cuidar el entorno visual.',
      },
    ],
    cloudUrl: 'https://meet.google.com',
  },
  {
    id: 'res-pdf-evaluacion',
    title: 'Cuaderno de Ejercicios: Comunicación Digital Efectiva',
    type: 'pdf',
    category: 'Documentos',
    durationOrSize: '2.4 MB · 18 págs.',
    summary:
      'Compendio de prácticas guiadas para redactar correos académicos, estructurar presentaciones en Canva y participar en debates.',
    author: 'Prof. Andrés Navarro',
    imageUrl: '/src/assets/images/resource_cloud_collaboration_1796232624345.jpg',
    highlights: [
      'Plantillas de correo formal para docentes',
      'Rúbrica de diseño limpio para diapositivas',
      'Ejercicios de síntesis de información web',
    ],
    documentContent: [
      'Ejercicio 1 - Asunto claro: Todo correo académico debe incluir en el asunto la materia, el grupo y el motivo concreto en menos de 8 palabras.',
      'Ejercicio 2 - Regla 6x6 en presentaciones: Máximo 6 viñetas por diapositiva y 6 palabras clave por línea para mantener la atención visual.',
      'Ejercicio 3 - Síntesis multimedia: Resume un artículo científico de 4 páginas en un esquema visual de tres bloques: Problema, Método y Conclusión.',
    ],
    cloudUrl: 'https://www.canva.com',
  },
];

export const INITIAL_ACTIVITIES: VirtualActivity[] = [
  {
    id: 'act-1',
    title: 'Mapa mental colaborativo sobre las TIC',
    type: 'Actividad',
    subject: 'Competencias Digitales',
    dueDate: '12 Dic 2026',
    description:
      'En equipos de 3 estudiantes, diseñen un mapa visual en Canva o Drive clasificando 6 herramientas digitales según su uso académico.',
    attachmentName: 'Guia_Mapa_Mental_TIC.pdf',
    completed: true,
  },
  {
    id: 'act-2',
    title: 'Práctica de búsqueda avanzada y fuentes confiables',
    type: 'Ejercicio',
    subject: 'Alfabetización Mediática',
    dueDate: '15 Dic 2026',
    description:
      'Localiza 3 artículos académicos en Google Académico sobre educación híbrida y verifica autor, año e institución de respaldo.',
    attachmentName: 'Ficha_Verificacion_Fuentes.docx',
    completed: false,
  },
  {
    id: 'act-3',
    title: 'Paquete de diapositivas: Almacenamiento en la Nube',
    type: 'Material',
    subject: 'Productividad en la Nube',
    dueDate: 'Disponible ahora',
    description:
      'Presentación de apoyo con ejemplos de permisos compartidos, copias de seguridad automáticas y trabajo simultáneo sin conflictos.',
    attachmentName: 'Modulo3_Nube_Educativa.pdf',
    completed: false,
  },
  {
    id: 'act-4',
    title: 'Grabación de micro-cápsula educativa (2 min)',
    type: 'Actividad',
    subject: 'Comunicación Multimedia',
    dueDate: '19 Dic 2026',
    description:
      'Explica un concepto de tu materia favorita apoyándote en una infografía propia y sube el enlace compartido al aula virtual.',
    attachmentName: 'Rubrica_Capsula_Video.pdf',
    completed: false,
  },
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    author: 'Prof. Sofía Méndez',
    role: 'Docente',
    topic: 'Aula Virtual',
    message:
      '¡Bienvenidos a la semana de innovación TIC! Recuerden revisar la infografía de ecosistema digital antes de iniciar el cuestionario.',
    timestamp: '09:15',
  },
  {
    id: 'msg-2',
    author: 'Mateo Herrera',
    role: 'Estudiante',
    topic: 'Herramientas TIC',
    message:
      '¿Para la actividad del mapa mental podemos compartir el enlace de Canva directamente en modo de solo lectura?',
    timestamp: '09:22',
  },
  {
    id: 'msg-3',
    author: 'Valeria Cruz',
    role: 'Estudiante',
    topic: 'Recursos',
    message:
      'El video de Seguridad en Internet estuvo súper claro. Me sirvió mucho la parte de verificar dominios institucionales.',
    timestamp: '09:27',
  },
];

export const TIC_TOOLS: TicTool[] = [
  {
    id: 'tool-drive',
    name: 'Google Drive',
    category: 'Almacenamiento en la Nube',
    description:
      'Guarda apuntes, PDFs y presentaciones en la nube para acceder desde computadora, tablet o celular y editar en equipo.',
    useCase: 'Repositorios grupales y copias de respaldo automáticas.',
    url: 'https://drive.google.com',
    iconKey: 'drive',
  },
  {
    id: 'tool-classroom',
    name: 'Google Classroom',
    category: 'Gestión del Aprendizaje',
    description:
      'Organiza asignaturas, calendarios de entrega, rúbricas y calificaciones en un entorno ordenado para docentes y estudiantes.',
    useCase: 'Entrega de tareas y seguimiento de retroalimentación.',
    url: 'https://classroom.google.com',
    iconKey: 'classroom',
  },
  {
    id: 'tool-canva',
    name: 'Canva Educación',
    category: 'Diseño Multimedia',
    description:
      'Crea infografías, mapas conceptuales, pósteres y presentaciones visuales atractivas mediante plantillas colaborativas.',
    useCase: 'Infografías educativas y exposiciones dinámicas.',
    url: 'https://www.canva.com/education/',
    iconKey: 'canva',
  },
  {
    id: 'tool-meet',
    name: 'Google Meet',
    category: 'Videoconferencia',
    description:
      'Conecta con tu clase mediante videollamadas estables con pantalla compartida, chat integrado y subtítulos en vivo.',
    useCase: 'Tutorías sincrónicas y exposiciones en equipo.',
    url: 'https://meet.google.com',
    iconKey: 'meet',
  },
  {
    id: 'tool-kahoot',
    name: 'Kahoot!',
    category: 'Gamificación y Quiz',
    description:
      'Convierte los repasos teóricos en retos dinámicos por tiempo para comprobar conocimientos de forma divertida.',
    useCase: 'Repasos grupales e interacción en tiempo real.',
    url: 'https://kahoot.com',
    iconKey: 'kahoot',
  },
  {
    id: 'tool-genially',
    name: 'Genially',
    category: 'Contenidos Interactivos',
    description:
      'Diseña imágenes interactivas, líneas de tiempo y escape rooms educativos sin necesidad de programar.',
    useCase: 'Presentaciones interactivas y gamificación visual.',
    url: 'https://genially.com',
    iconKey: 'genially',
  },
];

export const QUIZ_MODULES: QuizModule[] = [
  {
    id: 'quiz-fundamentos',
    title: 'Módulo 1: Fundamentos de las TIC',
    subtitle: 'Evalúa tu comprensión sobre conectividad, multimedia y aprendizaje digital.',
    estimatedMinutes: 4,
    questions: [
      {
        id: 'q1',
        prompt: '¿Cuál es el principal beneficio educativo del almacenamiento en la nube frente al guardado únicamente local?',
        options: [
          'Permite acceder, compartir y editar documentos en tiempo real desde cualquier dispositivo conectado.',
          'Elimina por completo la necesidad de organizar carpetas o nombrar archivos.',
          'Impide que más de una persona vea el mismo archivo al mismo tiempo.',
          'Funciona únicamente para archivos de audio sin formato de texto.',
        ],
        correctIndex: 0,
        explanation:
          'La nube facilita la continuidad del estudio desde cualquier dispositivo y habilita la colaboración simultánea entre compañeros.',
      },
      {
        id: 'q2',
        prompt: '¿Qué combinación representa correctamente una aplicación multimedia en el aula?',
        options: [
          'Imprimir únicamente hojas de texto sin gráficos ni esquemas.',
          'Integrar video explicativo, infografía interactiva y audio narrado sobre un mismo tema.',
          'Copiar un enlace web sin verificar su contenido ni autor.',
          'Desactivar el micrófono y la cámara durante toda la sesión práctica.',
        ],
        correctIndex: 1,
        explanation:
          'Los recursos multimedia combinan texto, imagen, audio y video para atender distintos estilos de aprendizaje.',
      },
      {
        id: 'q3',
        prompt: 'En una videoconferencia educativa, ¿qué práctica mejora la comunicación grupal?',
        options: [
          'Mantener todos los micrófonos abiertos cuando hay ruido ambiental.',
          'Usar el chat para solicitar la palabra y silenciar el micrófono mientras otro expone.',
          'Compartir pantalla sin avisar ni preparar el material previamente.',
          'Evitar toda interacción hasta que termine el semestre.',
        ],
        correctIndex: 1,
        explanation:
          'La netiqueta en videoconferencias asegura audio limpio y participación ordenada mediante turnos y chat.',
      },
      {
        id: 'q4',
        prompt: '¿Para qué se utilizan los formularios digitales en una plataforma educativa como EducaTIC?',
        options: [
          'Únicamente para cambiar los colores de fondo del navegador.',
          'Para recopilar consultas, entregas, encuestas y sugerencias de forma estructurada.',
          'Para reemplazar el sistema operativo de la computadora.',
          'Para bloquear el acceso de los estudiantes a los documentos PDF.',
        ],
        correctIndex: 1,
        explanation:
          'Los formularios digitales recopilan información ordenada, validan datos esenciales y facilitan el seguimiento docente.',
      },
    ],
  },
  {
    id: 'quiz-ciudadania',
    title: 'Módulo 2: Seguridad y Ciudadanía Digital',
    subtitle: 'Comprueba cómo proteger tu información y validar fuentes en Internet.',
    estimatedMinutes: 3,
    questions: [
      {
        id: 'qc1',
        prompt: 'Al investigar un tema en Internet para una tarea, ¿qué criterio confirma mayor confiabilidad?',
        options: [
          'Que tenga muchos anuncios llamativos y título sensacionalista.',
          'Que indique autoría identificable, fecha de actualización y respaldo institucional o académico.',
          'Que haya sido reenviado varias veces por mensajería sin enlace original.',
          'Que no cite ninguna fuente ni referencia bibliográfica.',
        ],
        correctIndex: 1,
        explanation:
          'Verificar autor, fecha y respaldo institucional reduce el riesgo de usar información errónea o desactualizada.',
      },
      {
        id: 'qc2',
        prompt: '¿Qué medida protege mejor tu cuenta escolar en plataformas como Classroom o Drive?',
        options: [
          'Usar la fecha de nacimiento como contraseña en todas las páginas.',
          'Activar la verificación en dos pasos y usar contraseñas únicas y extensas.',
          'Compartir la clave con el grupo de chat por si alguien necesita entrar.',
          'Dejar la sesión abierta en computadoras públicas sin cerrarla.',
        ],
        correctIndex: 1,
        explanation:
          'La autenticación en dos pasos añade una segunda barrera incluso si alguien descubre tu contraseña.',
      },
      {
        id: 'qc3',
        prompt: 'Si vas a compartir un documento de Google Drive con todo tu salón solo para lectura, ¿qué permiso debes elegir?',
        options: [
          'Editor para cualquier persona con el enlace.',
          'Lector (Solo lectura) para evitar modificaciones accidentales.',
          'Eliminar el archivo después de enviarlo.',
          'Propietario para todos los usuarios.',
        ],
        correctIndex: 1,
        explanation:
          'El rol de Lector permite descargar o consultar el material sin alterar el contenido original.',
      },
    ],
  },
];
