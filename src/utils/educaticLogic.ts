import {
  ActivityType,
  EducationalResource,
  QuizQuestion,
  ResourceType,
  VirtualActivity,
} from '../data/educaticData';

export type ResourceFilter = 'todos' | ResourceType;

export function filterResources(
  resources: EducationalResource[],
  activeFilter: ResourceFilter,
  searchQuery: string
): EducationalResource[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return resources.filter((item) => {
    const matchesType = activeFilter === 'todos' || item.type === activeFilter;
    if (!matchesType) return false;
    if (!normalizedQuery) return true;

    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.summary.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      item.author.toLowerCase().includes(normalizedQuery)
    );
  });
}

export interface ProgressStats {
  total: number;
  completed: number;
  percentage: number;
}

export function calculateCourseProgress(activities: VirtualActivity[]): ProgressStats {
  const total = activities.length;
  if (total === 0) {
    return { total: 0, completed: 0, percentage: 0 };
  }
  const completed = activities.filter((act) => act.completed).length;
  const percentage = Math.round((completed / total) * 100);
  return { total, completed, percentage };
}

export interface QuizQuestionBreakdown {
  questionId: string;
  prompt: string;
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
  explanation: string;
}

export interface QuizResult {
  totalQuestions: number;
  correctCount: number;
  percentage: number;
  performanceLabel: 'Excelente dominio' | 'Buen progreso' | 'Sigue practicando';
  breakdown: QuizQuestionBreakdown[];
}

export function calculateQuizResult(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>
): QuizResult {
  const totalQuestions = questions.length;
  if (totalQuestions === 0) {
    return {
      totalQuestions: 0,
      correctCount: 0,
      percentage: 0,
      performanceLabel: 'Sigue practicando',
      breakdown: [],
    };
  }

  let correctCount = 0;
  const breakdown: QuizQuestionBreakdown[] = questions.map((question) => {
    const selectedIndex =
      typeof selectedAnswers[question.id] === 'number'
        ? selectedAnswers[question.id]
        : null;
    const isCorrect = selectedIndex === question.correctIndex;
    if (isCorrect) {
      correctCount += 1;
    }
    return {
      questionId: question.id,
      prompt: question.prompt,
      selectedIndex,
      correctIndex: question.correctIndex,
      isCorrect,
      explanation: question.explanation,
    };
  });

  const percentage = Math.round((correctCount / totalQuestions) * 100);
  let performanceLabel: QuizResult['performanceLabel'] = 'Sigue practicando';
  if (percentage >= 85) {
    performanceLabel = 'Excelente dominio';
  } else if (percentage >= 60) {
    performanceLabel = 'Buen progreso';
  }

  return {
    totalQuestions,
    correctCount,
    percentage,
    performanceLabel,
    breakdown,
  };
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateContactForm(input: {
  name: string;
  email: string;
  topic: string;
  message: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (input.name.trim().length < 2) {
    errors.name = 'Ingresa tu nombre completo (mínimo 2 caracteres).';
  }
  if (!emailRegex.test(input.email.trim())) {
    errors.email = 'Ingresa un correo electrónico válido.';
  }
  if (!input.topic.trim()) {
    errors.topic = 'Selecciona el motivo de tu consulta.';
  }
  if (input.message.trim().length < 10) {
    errors.message = 'Escribe tu sugerencia o consulta (mínimo 10 caracteres).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateActivityForm(input: {
  title: string;
  subject: string;
  type: ActivityType;
  description: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.title.trim().length < 4) {
    errors.title = 'El título debe tener al menos 4 caracteres.';
  }
  if (input.subject.trim().length < 3) {
    errors.subject = 'Especifica la asignatura o área temática.';
  }
  if (input.description.trim().length < 10) {
    errors.description = 'Describe la actividad o instrucciones (mínimo 10 caracteres).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateChatMessage(input: {
  author: string;
  message: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.author.trim().length < 2) {
    errors.author = 'Escribe tu nombre para participar.';
  }
  if (input.message.trim().length < 3) {
    errors.message = 'Escribe una pregunta u opinión antes de enviar.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
