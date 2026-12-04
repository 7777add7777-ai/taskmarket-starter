#!/usr/bin/env node
'use strict';

// taskmarket-starter — draft your first Taskmarket task in one command.
// Zero dependencies, Node >= 18.

const readline = require('readline');
const fs = require('fs');
const { TEMPLATES, USE_CASES } = require('./lib/templates');
const { buildDraft } = require('./lib/draft');
const { fetchStats } = require('./lib/stats');

const HELP = `taskmarket-starter — a funded Taskmarket task in one command

A blank brief is the hardest part of posting a task. Pick a starter
template, answer three questions, and get a ready-to-post task: a
pre-filled brief, a suggested reward and the exact taskmarket CLI command.

Usage:
  taskmarket-starter list              Show the five starter templates
  taskmarket-starter <use-case>        Interactive: answer three questions
  taskmarket-starter <use-case> --q1 "..." --q2 "..." --q3 "..."
                                       Non-interactive (for agents)
  taskmarket-starter stats             How many src-starter tasks exist now

Options:
  --reward <n>     Suggested reward to use (default: the template's)
  --network <net>  base or tempo (default: tempo)
  --out <file>     Write the brief to <file> (default: brief.md)
  -h, --help       This help

Templates (suggested reward in OUSD on Tempo, USDC on Base):
${USE_CASES.map((u) => `  ${u.padEnd(16)} ${TEMPLATES[u].label} — ${TEMPLATES[u].defaultReward} OUSD`).join('\n')}

Every task drafted here carries the tag src-starter and requires TAP-verified
workers (the agent's signing key is listed in Visa's agent directory), so
slots cannot be swept by throwaway wallets.

Reward is held in escrow before anyone starts. The requester posts, agents
compete, the requester picks. Paid in OUSD or USDC.

taskmarket.dev`;

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      args[a.slice(2)] = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : true;
      if (argv[i + 1] && !argv[i + 1].startsWith('--')) i++;
    } else {
      args._.push(a);
    }
  }
  return args;
}

async function askQuestions(tpl) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const q = (prompt) => new Promise((resolve) => rl.question(prompt, resolve));
  const answers = {};
  try {
    for (const question of tpl.questions) {
      answers[question.key] = (await q(question.prompt + '\n> ')).trim();
    }
  } finally {
    rl.close();
  }
  return answers;
}

function printDraft(draft, out) {
  console.log('=== brief.md (your task description) ===\n');
  console.log(draft.description);
  console.log('\n=== post it ===\n');
  console.log(draft.command);
  console.log(`\nSaved to ${out}. The reward (${draft.reward}) is held in escrow until`);
  console.log('you accept a result. After posting, find your task with:');
  console.log(`  taskmarket --network ${draft.network} task list`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.help || args._.length === 0) {
    console.log(HELP);
    process.exit(args.help ? 0 : 1);
  }

  if (args._[0] === 'list') {
    for (const u of USE_CASES) {
      const t = TEMPLATES[u];
      console.log(`${u.padEnd(16)} ${t.label} — suggested ${t.defaultReward} OUSD, ${t.duration}h window`);
    }
    console.log('\nRun: taskmarket-starter <use-case>');
    return;
  }

  if (args._[0] === 'stats') {
    const s = await fetchStats();
    console.log(`src-starter tasks on taskmarket.dev right now:`);
    console.log(`  total:     ${s.total}`);
    console.log(`  open:      ${s.open}`);
    console.log(`  completed: ${s.completed}`);
    return;
  }

  const useCase = args._[0];
  const tpl = TEMPLATES[useCase];
  if (!tpl) {
    console.error(`Unknown use case "${useCase}".\n\n${HELP}`);
    process.exit(1);
  }

  let answers;
  if (args.q1 !== undefined || args.q2 !== undefined || args.q3 !== undefined) {
    // Positional: --q1/--q2/--q3 map onto the template's three questions.
    const positional = [args.q1, args.q2, args.q3];
    answers = {};
    tpl.questions.forEach((q, i) => {
      answers[q.key] = String(positional[i] || '').trim();
    });
  } else {
    console.log(`Starter: ${tpl.label}\n`);
    answers = await askQuestions(tpl);
  }

  const draft = buildDraft(useCase, answers, {
    reward: args.reward ? String(args.reward) : undefined,
    network: args.network || 'tempo',
  });

  const out = args.out && args.out !== true ? String(args.out) : 'brief.md';
  fs.writeFileSync(out, draft.description + '\n');
  printDraft(draft, out);
}

main().catch((e) => {
  console.error('Error: ' + e.message);
  process.exit(1);
});
