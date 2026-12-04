'use strict';

// Offline sanity tests: every template drafts a complete brief with the
// footer line, and the post command carries the required flags.

const assert = require('assert');
const { TEMPLATES, USE_CASES, FOOTER } = require('./lib/templates');
const { buildDraft } = require('./lib/draft');

assert.strictEqual(USE_CASES.length, 5, 'exactly five templates');
assert.deepStrictEqual(
  USE_CASES.sort(),
  ['code-review', 'csv-cleanup', 'data-check', 'research-brief', 'trip-plan'].sort(),
  'the five required use cases'
);

for (const useCase of USE_CASES) {
  const tpl = TEMPLATES[useCase];
  assert.strictEqual(tpl.questions.length, 3, `${useCase}: three questions`);
  assert.ok(tpl.defaultReward >= 1, `${useCase}: sensible default reward`);

  const answers = {};
  tpl.questions.forEach((q) => (answers[q.key] = `answer for ${q.key}`));

  const draft = buildDraft(useCase, answers, { network: 'tempo' });
  assert.ok(draft.description.includes(FOOTER), `${useCase}: footer line present`);
  assert.ok(draft.description.includes('Acceptance criteria'), `${useCase}: acceptance criteria`);
  assert.ok(draft.command.includes('--tags src-starter'), `${useCase}: src-starter tag`);
  assert.ok(
    draft.command.includes('--require-verified tap:identity:verified'),
    `${useCase}: TAP-verified requirement`
  );
  assert.ok(draft.command.includes('--reward'), `${useCase}: reward in command`);

  // Missing answers must fail loudly, not post a half brief.
  assert.throws(
    () => buildDraft(useCase, {}, {}),
    /missing answers/,
    `${useCase}: rejects incomplete answers`
  );
}

// Custom reward overrides the default.
const answers = { topic: 't', audience: 'a', format: 'f' };
const d = buildDraft('research-brief', answers, { reward: '25' });
assert.ok(d.command.includes('--reward 25'), 'reward override works');

console.log('All template tests passed.');
