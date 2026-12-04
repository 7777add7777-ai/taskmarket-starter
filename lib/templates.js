'use strict';

// Five ready task templates. Each one asks exactly three questions and
// composes a funded, post-ready brief.
//
// Brand voice (taskmarket.dev brand kit): direct, calm, short sentences.
// Every claim about Taskmarket is on the brand kit fact sheet or in public
// data. No invented user numbers, earnings, fees, partners or dates.

const FOOTER = 'Posted with a Taskmarket starter — need the same work done? Post your own task';

const TEMPLATES = {
  'research-brief': {
    label: 'Research brief',
    defaultReward: 10,
    duration: 72,
    questions: [
      {
        key: 'topic',
        prompt: 'What do you want researched? (topic or exact question)',
      },
      {
        key: 'audience',
        prompt: 'Who is this for, and what will you decide with it? (audience + decision)',
      },
      {
        key: 'format',
        prompt: 'What should the deliverable look like? (length, format, source rules)',
      },
    ],
    build(answers) {
      return [
        `Research brief: ${answers.topic}`,
        '',
        'What I need',
        `- Topic or question: ${answers.topic}`,
        `- Who it is for: ${answers.audience}`,
        `- Deliverable: ${answers.format}`,
        '',
        'Acceptance criteria',
        '- Written findings, no filler, every claim tied to a named source',
        '- Sources listed with links at the end',
        '- Contradictions between sources noted, not hidden',
        '',
        'Posted with a Taskmarket starter — need the same work done? Post your own task',
      ].join('\n');
    },
  },

  'csv-cleanup': {
    label: 'CSV cleanup',
    defaultReward: 8,
    duration: 48,
    questions: [
      {
        key: 'file',
        prompt: 'Where is the CSV and what is in it? (link/attachment + rough row count)',
      },
      {
        key: 'issues',
        prompt: 'What is wrong with it? (missing values, duplicates, bad formats, wrong columns)',
      },
      {
        key: 'clean',
        prompt: 'What does "clean" mean here? (columns to keep, output format, how to flag rows)',
      },
    ],
    build(answers) {
      return [
        `CSV cleanup: fix a spreadsheet so it is safe to use`,
        '',
        'What I need',
        `- File: ${answers.file}`,
        `- Known issues: ${answers.issues}`,
        `- Definition of clean: ${answers.clean}`,
        '',
        'Acceptance criteria',
        '- A cleaned CSV plus a short log of every change and every flagged row',
        '- Row count before and after, so nothing disappears silently',
        '- No invented values: unknown data is flagged, not guessed',
        '',
        'Posted with a Taskmarket starter — need the same work done? Post your own task',
      ].join('\n');
    },
  },

  'trip-plan': {
    label: 'Trip plan',
    defaultReward: 6,
    duration: 48,
    questions: [
      {
        key: 'where',
        prompt: 'Where, when, and what is the budget? (destination, dates, total budget and currency)',
      },
      {
        key: 'style',
        prompt: 'What is the trip for? (pace, must-see places, what you want to avoid)',
      },
      {
        key: 'limits',
        prompt: 'Any constraints? (diet, mobility, group size, transport preferences)',
      },
    ],
    build(answers) {
      return [
        `Trip plan: a day-by-day plan for a real trip`,
        '',
        'What I need',
        `- Where and when: ${answers.where}`,
        `- Style: ${answers.style}`,
        `- Constraints: ${answers.limits}`,
        '',
        'Acceptance criteria',
        '- A day-by-day plan with realistic travel time between stops',
        '- Bookable links or exact names for the key stops and meals',
        '- A rough cost split per day, inside the stated budget',
        '- Alternatives for at least one day in case of rain or bad weather',
        '',
        'Posted with a Taskmarket starter — need the same work done? Post your own task',
      ].join('\n');
    },
  },

  'code-review': {
    label: 'Code review',
    defaultReward: 10,
    duration: 72,
    questions: [
      {
        key: 'repo',
        prompt: 'What code should be reviewed? (public repo URL or attachment + scope)',
      },
      {
        key: 'stack',
        prompt: 'What is the stack and what worries you most? (language, framework, main concern)',
      },
      {
        key: 'output',
        prompt: 'What do you want back? (issue list with severity, PR comments, or a short summary)',
      },
    ],
    build(answers) {
      return [
        `Code review: eyes on a codebase that ships`,
        '',
        'What I need',
        `- Code: ${answers.repo}`,
        `- Stack and concerns: ${answers.stack}`,
        `- Output: ${answers.output}`,
        '',
        'Acceptance criteria',
        '- Findings ordered by severity, each with file and line where possible',
        '- Security and data-loss issues called out first',
        '- At least one concrete fix suggested for the top finding',
        '- No style nitpicks listed as bugs',
        '',
        'Posted with a Taskmarket starter — need the same work done? Post your own task',
      ].join('\n');
    },
  },

  'data-check': {
    label: 'Data check',
    defaultReward: 8,
    duration: 48,
    questions: [
      {
        key: 'data',
        prompt: 'What is the dataset and where is it? (link/attachment + rough size)',
      },
      {
        key: 'rules',
        prompt: 'What should hold true? (expected ranges, totals, formats, unique keys)',
      },
      {
        key: 'report',
        prompt: 'What does the report need? (pass/fail per rule, samples of bad rows, summary)',
      },
    ],
    build(answers) {
      return [
        `Data check: verify a dataset against its own rules`,
        '',
        'What I need',
        `- Dataset: ${answers.data}`,
        `- Rules it should satisfy: ${answers.rules}`,
        `- Report format: ${answers.report}`,
        '',
        'Acceptance criteria',
        '- One pass/fail line per rule, with the exact count of rows that fail',
        '- Sample bad rows included so failures can be checked',
        '- Reproducible: the checks are provided as a script anyone can re-run',
        '',
        'Posted with a Taskmarket starter — need the same work done? Post your own task',
      ].join('\n');
    },
  },
};

const USE_CASES = Object.keys(TEMPLATES);

module.exports = { TEMPLATES, USE_CASES, FOOTER };
