import assert from 'node:assert/strict';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import course from '../dist/server/index.js';
import {openCourseDatabase} from '../scripts/sqlite.mjs';
import {lessons, finalAssessment} from '../web/lessons.js';

const origin = 'https://corso.example.test';
const cookieName = 'ia_corso_session=';

async function call(env, path, {body, cookie} = {}) {
  const headers = {};
  if (cookie) headers.Cookie = cookie;
  if (body !== undefined) {
    headers.Origin = origin;
    headers['Content-Type'] = 'application/json';
  }
  return course.fetch(new Request(origin + path, {
    method: body === undefined ? 'GET' : 'POST',
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  }), env);
}

async function register(env, email) {
  const response = await call(env, '/api/account/register', {
    body: {firstName: 'Persona', lastName: 'Prova', email, phone: '+39000000000'},
  });
  assert.equal(response.status, 201);
  const cookie = response.headers.get('Set-Cookie');
  assert.ok(cookie?.startsWith(cookieName));
  return {cookie: cookie.split(';')[0], code: (await response.json()).code};
}

test('I materiali del corso e la pagina iniziale si aprono come ospite', async () => {
  const env = await openCourseDatabase(':memory:');
  try {
    assert.equal(lessons.length, 12);
    assert.equal(lessons.flatMap(lesson => lesson.questions).length + finalAssessment.questions.length, 48);
    const illustrations = lessons.flatMap(lesson => lesson.sections.map(section => section.visual));
    assert.equal(illustrations.length, 36);
    assert.equal((await call(env, '/')).status, 200);
    for (const illustration of illustrations) {
      assert.ok(illustration.alt);
      const response = await call(env, '/' + illustration.src);
      assert.equal(response.status, 200);
      assert.match(response.headers.get('Content-Type'), /^image\/webp/);
    }
    assert.equal((await call(env, '/api/progress')).status, 401);
  } finally {
    env.close();
  }
});

test('Il profilo ritrova una verifica in corso dopo il riavvio', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'corso-test-'));
  const file = join(directory, 'corso.sqlite');
  let env = await openCourseDatabase(file);
  try {
    const email = 'persona@installazione.example';
    const {cookie, code} = await register(env, email);
    assert.equal((await call(env, '/api/progress/visit', {body: {lesson: 1}, cookie})).status, 200);

    const draft = {id: crypto.randomUUID(), quiz: '1', revision: 0, answers: [1, null, null], step: 1, done: false};
    const saved = await call(env, '/api/progress/attempt', {body: draft, cookie});
    assert.equal(saved.status, 200);
    assert.equal((await saved.json()).attempt.revision, 1);

    env.close();
    env = await openCourseDatabase(file);
    const login = await call(env, '/api/account/login', {body: {email, code}});
    assert.equal(login.status, 200);
    const newCookie = login.headers.get('Set-Cookie').split(';')[0];
    assert.notEqual(newCookie, cookie);

    const restored = await call(env, '/api/progress', {cookie: newCookie});
    assert.equal(restored.status, 200);
    const state = await restored.json();
    assert.deepEqual(state.visits, [1]);
    assert.deepEqual(state.latest[0].answers, draft.answers);
    assert.equal(state.latest[0].step, draft.step);
  } finally {
    env.close();
    await rm(directory, {recursive: true, force: true});
  }
});

test('Ogni profilo vede solo le proprie attività', async () => {
  const env = await openCourseDatabase(':memory:');
  try {
    const first = await register(env, 'primo@installazione.example');
    const second = await register(env, 'secondo@installazione.example');
    assert.equal((await call(env, '/api/progress/visit', {body: {lesson: 3}, cookie: first.cookie})).status, 200);
    const mine = await call(env, '/api/progress', {cookie: first.cookie});
    const theirs = await call(env, '/api/progress', {cookie: second.cookie});
    assert.deepEqual((await mine.json()).visits, [3]);
    assert.deepEqual((await theirs.json()).visits, []);
  } finally {
    env.close();
  }
});
