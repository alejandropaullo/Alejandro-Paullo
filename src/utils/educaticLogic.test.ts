import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_ACTIVITIES, INITIAL_RESOURCES, QUIZ_MODULES } from '../data/educaticData';
import {
  calculateCourseProgress,
  calculateQuizResult,
  filterResources,
  validateActivityForm,
  validateChatMessage,
  validateContactForm,
} from './educaticLogic';

test('filterResources filters by resource type and search query', () => {
  const all = filterResources(INITIAL_RESOURCES, 'todos', '');
  assert.equal(all.length, INITIAL_RESOURCES.length);

  const videos = filterResources(INITIAL_RESOURCES, 'video', '');
  assert.equal(videos.length, 2);
  assert.ok(videos.every((r) => r.type === 'video'));

  const cloudPdfs = filterResources(INITIAL_RESOURCES, 'pdf', 'nube');
  assert.equal(cloudPdfs.length, 1);
  assert.equal(cloudPdfs[0].id, 'res-pdf-nube');
});

test('calculateCourseProgress computes completed count and percentage accurately', () => {
  const stats = calculateCourseProgress(INITIAL_ACTIVITIES);
  assert.equal(stats.total, 4);
  assert.equal(stats.completed, 1);
  assert.equal(stats.percentage, 25);

  const emptyStats = calculateCourseProgress([]);
  assert.deepEqual(emptyStats, { total: 0, completed: 0, percentage: 0 });
});

test('calculateQuizResult grades answers and returns accurate breakdown', () => {
  const quiz = QUIZ_MODULES[0];
  const answers: Record<string, number> = {
    q1: 0,
    q2: 1,
    q3: 1,
    q4: 0, // incorrect (correct is 1)
  };
  const result = calculateQuizResult(quiz.questions, answers);
  assert.equal(result.totalQuestions, 4);
  assert.equal(result.correctCount, 3);
  assert.equal(result.percentage, 75);
  assert.equal(result.performanceLabel, 'Buen progreso');
  assert.equal(result.breakdown[3].isCorrect, false);
});

test('validateContactForm rejects invalid inputs and accepts valid data', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'correo-invalido',
    topic: '',
    message: 'Hola',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.topic);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Camila Rojas',
    email: 'camila@colegio.edu',
    topic: 'Sugerencia',
    message: 'Me gustaría proponer un taller práctico de infografías interactivas.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateActivityForm and validateChatMessage enforce minimum fields', () => {
  const badActivity = validateActivityForm({
    title: 'Hi',
    subject: 'TI',
    type: 'Actividad',
    description: 'Corto',
  });
  assert.equal(badActivity.valid, false);

  const goodActivity = validateActivityForm({
    title: 'Diseño de infografía TIC',
    subject: 'Informática',
    type: 'Actividad',
    description: 'Elaborar una infografía sobre el uso responsable de la nube.',
  });
  assert.equal(goodActivity.valid, true);

  const badChat = validateChatMessage({ author: '', message: 'a' });
  assert.equal(badChat.valid, false);

  const goodChat = validateChatMessage({
    author: 'Lucas',
    message: '¿A qué hora inicia la tutoría de hoy?',
  });
  assert.equal(goodChat.valid, true);
});
