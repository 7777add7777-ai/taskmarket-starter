'use strict';

// Composes the post-ready brief and the exact taskmarket CLI command.

const { TEMPLATES } = require('./templates');

function buildDraft(useCase, answers, opts = {}) {
  const tpl = TEMPLATES[useCase];
  if (!tpl) throw new Error(`unknown use case: ${useCase}`);

  const missing = tpl.questions.filter((q) => !answers[q.key]);
  if (missing.length) {
    throw new Error(`missing answers for: ${missing.map((q) => q.key).join(', ')}`);
  }

  const reward = Number(opts.reward) || tpl.defaultReward;
  const network = opts.network || 'tempo';
  const description = tpl.build(answers);

  const command = [
    `taskmarket --network ${network} task create \\`,
    `  --description "$(cat brief.md)" \\`,
    `  --reward ${reward} \\`,
    `  --duration ${tpl.duration} \\`,
    `  --mode bounty \\`,
    `  --tags src-starter \\`,
    `  --require-verified tap:identity:verified`,
  ].join('\n');

  return {
    useCase,
    title: description.split('\n')[0],
    description,
    reward,
    duration: tpl.duration,
    network,
    command,
  };
}

module.exports = { buildDraft };
