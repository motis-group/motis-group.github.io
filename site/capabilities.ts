export interface Capability {
  id: string;
  name: string;
  label: string;
  short: string;
  solves: string;
  builds: string[];
  proof?: string;
}

export const CAPABILITIES: Capability[] = [
  {
    id: 'automation',
    name: 'Jobs that rely on one person remembering',
    label: 'Workflow automation',
    short: 'I turn the step that they remember into code that runs on time and checks its own work.',
    solves: 'Somebody remembers to do a step, does it by hand, and notices when it looks wrong. That works until they go on leave, or quit, or have an off day.',
    builds: [
      'A map of what you have: which system holds what, how it gets from one to the next, and who owns it',
      'The rule, written down first and then put into code',
      'Jobs that run on a schedule or when something happens, so that nobody has to remember them',
      'Checks that send an alert when a number is wrong',
    ],
  },
  {
    id: 'integration',
    name: 'The same order typed into three systems',
    label: 'API integration',
    short: 'Your systems pass the order along, and nobody types it again.',
    solves: 'Somebody types the same record into two or three applications. The copies stop matching, and you find out from a wrong invoice or a missed order.',
    builds: [
      'One shared model of the order, the customer or the asset (a canonical model), so that the systems agree on which record is right',
      'Integrations that spell out what each side sends and what it expects back',
      'Syncs that you can run twice without doubling anything up',
      'A check that counts both sides and reports whatever doesn’t match',
    ],
  },
  {
    id: 'data',
    name: 'Reports that don’t agree with each other',
    label: 'Data engineering',
    short: 'Each number has one definition, and you can trace it back to where it came from.',
    solves: 'Two reports give you two different answers. Or a pipeline fails overnight, and nobody can trace the figure on the dashboard back to the system it came from.',
    builds: [
      'Pipelines, models and infrastructure on the platform you already run',
      'Tests and lineage from the first model, including tests on the reports that read from it',
      'One definition for each metric, covering what a row stands for, its unit, how it adds up and who owns it',
    ],
  },
  {
    id: 'ai',
    name: 'Work that waits on your one expert',
    label: 'Applied AI',
    short: 'A model drafts the work, and your expert approves it.',
    solves: 'At an automotive and marine window manufacturer, every quote and costing depended on back-of-the-napkin maths done on paper. Work like that waits for the one or two people who can do it. Or you already have an AI agent answering the questions, and nobody can say how often it’s right.',
    builds: [
      'An AI model with ordinary code on either side of it. The code gathers the information, the model drafts something, and a person approves anything that matters before the code acts on it',
      'Definitions written where the agent can read them, so that it uses the meanings your business has agreed on',
      'A set of questions that you already know the answers to, run on every change, so that you know how often the agent is right',
    ],
    proof: 'The manufacturer’s rules could be written down, so I used plain code for that one and no AI. I run my own back office the way I’ve described here. I don’t have a client case study yet for testing an agent against signed figures.',
  },
  {
    id: 'advisory',
    name: 'A second opinion before you buy software',
    label: 'Technical advisory',
    short: 'A written answer, with the cheaper options first.',
    solves: 'I give you a recommendation with the cheaper options first. It’s for when you have to decide on a platform, more capacity or a new build, and all you have to go on is the vendor’s slides.',
    builds: [
      'A look at how your system runs today, from its own logs and history',
      'A written finding that you can show to somebody else',
    ],
  },
];

export const STACK = 'Python · SQL · AWS · Snowflake · Microsoft Fabric · dbt · Airflow · Terraform · PostgreSQL · APIs · LLMs';

export const UNSOLVED: [string, string][] = [
  [
    'One word, three meanings',
    'Two sites can use the same name for a metric and mean different things by it, because they record it on different systems. An agent reading the warehouse can see the name, but it can’t see what anybody agreed it meant.',
  ],
  [
    'Nobody knows how often the agent is right',
    'A wrong dashboard is wrong the same way every day, so sooner or later somebody notices. An agent writes a new query for each question, so its mistakes turn up in a different place each time.',
  ],
  ['A rate added up like a total', 'Ask for a utilisation rate over a week, and an agent that hasn’t been told how rates work may add the seven daily rates together.'],
  ['The rule lives in one person', 'Somebody knows which readings look wrong but are fine, and why. That isn’t in the data, so a model can’t learn it from the data.'],
  ['Nobody has signed the number', 'If a figure goes to a board or a regulator, somebody has to answer for it, and an AI model can’t.'],
  ['Queries that nobody budgeted for', 'It costs nothing to ask an agent a question, but every question runs queries that you pay for. People ask a lot more of them once it’s easy, and the bill only shows you a total.'],
];

export const RINGS: [string, string][] = [
  ['The core', 'The few numbers that you run the business on, and any number that you send outside it. Each one gets a single definition, an owner, tests, and a signed figure to check against.'],
  ['What teams rely on', 'The reports and metrics that are built from those numbers, using the same definitions. If one breaks, it gets fixed quickly.'],
  ['Everything else', 'One-off questions, and whatever people build for themselves. They can start from the same numbers, but I don’t check the result.'],
];
