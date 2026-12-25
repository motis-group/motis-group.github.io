export type NodeKind = 'system' | 'person' | 'check' | 'output';

export interface FlowNode {
  kind: NodeKind;
  label: string;
  note?: string;
}

export interface Case {
  slug: string;
  sector: 'Mining' | 'Automotive' | 'Retail' | 'Manufacturing' | 'Care' | 'Superannuation' | 'Software';
  client: string;
  title: string;
  summary: string;
  tags: string[];
  capabilities: string[];
  status: string;
  context: string[];
  problem: string[];
  architecture?: string[];
  implementation: string[];
  outcome: string[];
  figures?: [string, string][];
  technical: [string, string][];
  before: FlowNode[];
  after: FlowNode[];
}

export const CASES: Case[] = [
  {
    slug: 'quote-to-order',
    sector: 'Manufacturing',
    client: 'Alfab, an automotive and marine window manufacturer',
    title: 'A quote drawn, priced and turned into an order in one place',
    summary: 'Alfab prices glass by its shape and finish. I built an app where they draw the piece, get the price, print the quote and turn it into an order.',
    tags: ['Workflow automation', 'API integration', 'Web application'],
    capabilities: ['Workflow automation', 'API integration'],
    status: 'In use, extended in small increments',
    context: ['Alfab makes automotive and marine windows to order. Every quote and costing used to be worked out on paper, back-of-the-napkin style. Every job is a different shape, so every job has to be priced separately.'],
    problem: [
      'The price depends on the height, width and perimeter, the thickness and colour of the glass, and finishing such as polished edges, ceramic bands and holes. Once the customer said yes, somebody had to type the quote again as an order.',
    ],
    architecture: [
      'I put the pricing rules into code, so that the same piece of glass always gets the same price. The app takes the measurements from the drawing.',
      'The quote stays the same record from the first drawing to the order. It can have glass, windows and awnings on it together. The customers come from the accounting system, so there’s only one list to keep up to date.',
    ],
    implementation: [
      'It runs in the browser. You draw the piece as a polygon, and it measures the height, width and perimeter. Then you choose the thickness, the colour and the finishing, and it gives you the price.',
      'It prints the quote for the customer, and when they accept, it turns the quote into an order.',
    ],
    outcome: ['The pricing rules are in one place now, and every quote uses them. Alfab still asks me to add to it, a few hours at a time.'],
    technical: [
      ['Stack', 'React, TypeScript, Tailwind CSS'],
      ['Integration', 'Customer import from the accounting system'],
      ['Scope', 'Drawing and pricing, printed quotes, multi-line quotes, quote-to-order'],
    ],
    before: [
      { kind: 'person', label: 'Estimator', note: 'works out the price on paper' },
      { kind: 'output', label: 'Quote' },
      { kind: 'person', label: 'Re-entry', note: 'quote typed again as an order' },
      { kind: 'output', label: 'Order' },
    ],
    after: [
      { kind: 'system', label: 'Drawing', note: 'height, width, perimeter' },
      { kind: 'check', label: 'Pricing rules', note: 'in code' },
      { kind: 'output', label: 'Printed quote' },
      { kind: 'output', label: 'Order', note: 'made from the quote' },
    ],
  },
  {
    slug: 'store-data-model',
    sector: 'Retail',
    client: 'Online specialist retailer',
    title: 'One template for every product, and a weekly check',
    summary: 'An online store had added its products one at a time, each a bit differently. I gave it one template for all of them, and a weekly check that lists the ones that don’t fit.',
    tags: ['Data model', 'Workflow automation', 'E-commerce'],
    capabilities: ['Workflow automation'],
    status: 'Delivered for a fixed price',
    context: ['An online retailer of specialist sports gear runs its own store. I looked over the store first, before we talked about price.'],
    problem: [
      'People had added products over several years, each a little differently, and the templates in the store had to cope with every version. The only way to keep the products consistent was for somebody to look through them.',
    ],
    architecture: [
      'Every product follows one data model, and one product template reads from it. The store already had a developer, so they own the templates and I own the data underneath.',
      'Once a week, a check compares the products with the model and lists the ones that no longer follow it.',
    ],
    implementation: ['The job covers the data model, the template, the weekly check, and short recordings that show how to do the routine jobs.'],
    outcome: ['The price is fixed, and the job ends when I hand it over. I also priced a version where I’d look after it every month, and we agreed not to do that.'],
    technical: [
      ['Platform', 'Shopify'],
      ['Check', 'Weekly report of products that don’t follow the data model'],
      ['Handed over', 'The model, the check, and recorded walkthroughs for routine jobs'],
    ],
    before: [
      { kind: 'system', label: 'Products', note: 'each entered a little differently' },
      { kind: 'person', label: 'Somebody', note: 'looks through them by hand' },
      { kind: 'output', label: 'Storefront' },
    ],
    after: [
      { kind: 'system', label: 'Data model' },
      { kind: 'system', label: 'One template' },
      { kind: 'check', label: 'Weekly check' },
      { kind: 'output', label: 'Storefront' },
    ],
  },
  {
    slug: 'fixture-builds',
    sector: 'Retail',
    client: 'National retailer',
    title: 'Every change waited on one engineer’s access',
    summary: 'A data team could only test a change by rebuilding from live data, and only one engineer had the access to do that. Now anyone on the team can run the test.',
    tags: ['Data engineering', 'dbt', 'Snowflake'],
    capabilities: ['Data engineering', 'Workflow automation'],
    status: 'Delivered',
    context: ['A national retailer’s platform team builds its data products with dbt on Snowflake.'],
    problem: [
      'To see whether a change worked, you had to rebuild from live data. That meant dropping schemas and creating them again, and only one engineer was allowed to do it. Every pull request had to wait until they were free.',
    ],
    architecture: [
      'I wanted anyone to be able to run a build from the files in the repository. So I changed the seeds and snapshots to build from test data that sits next to the code. It works on any branch, and nobody needs special access.',
    ],
    implementation: ['When somebody updates a seed, everything that depends on it is rebuilt. The test that only one person could run is now a step in the pipeline.'],
    outcome: ['It saved hours on each change, and the team stopped waiting for one person.'],
    technical: [
      ['Stack', 'dbt on Snowflake'],
      ['Tests', 'A full build from test data, run in the pipeline'],
      ['Handed over', 'The build, the data products that go through it, and a testing framework that the team adds to'],
    ],
    before: [
      { kind: 'system', label: 'Pull request' },
      { kind: 'person', label: 'One engineer', note: 'has the access to drop schemas' },
      { kind: 'system', label: 'Rebuild on live data' },
      { kind: 'output', label: 'Change tested, after a wait' },
    ],
    after: [
      { kind: 'system', label: 'Pull request' },
      { kind: 'check', label: 'Build from test data', note: 'runs on any branch' },
      { kind: 'output', label: 'Change tested in the pipeline' },
    ],
  },
  {
    slug: 'regulatory-test-suite',
    sector: 'Automotive',
    client: 'Australian automotive distributor',
    title: 'One analyst’s spreadsheet, rewritten as a test suite',
    summary: 'A new federal standard meant that every vehicle sold earned a credit or a penalty. The only check on the figure was a spreadsheet that one person understood.',
    tags: ['Workflow automation', 'Regulatory reporting', 'Microsoft Fabric'],
    capabilities: ['Workflow automation', 'Data engineering'],
    status: 'Delivered',
    context: [
      'Under a federal efficiency standard, every vehicle that the distributor sold earned a credit or a penalty. The figure that goes to the regulator comes from a model in the data warehouse.',
    ],
    problem: [
      'One analyst checked that figure against a spreadsheet that they had built themselves. It worked, but nobody else could run it. If they left and the figure went wrong, the regulator could have been the first to know.',
    ],
    architecture: [
      'I turned the spreadsheet into a written specification first, so that people could argue about the rules in plain words. Then I turned each rule into a test on the warehouse.',
      'The tests run in a notebook on the same platform as the data, so they don’t depend on anybody’s laptop. The test register and the daily status update come out of the same run, so they always match the tests.',
    ],
    implementation: [
      'I sat with the analyst and wrote down every rule that they applied by hand. Each one is now a test, and it fails if the warehouse disagrees with the rule.',
      'We used the same tests for user acceptance, so when the business signed off, they signed off a particular run.',
    ],
    outcome: ['The check doesn’t depend on one person or one file any more. The support team runs the tests without me, and people can build their own reports from the models that have been checked.'],
    technical: [
      ['Platform', 'Microsoft Fabric warehouse and notebooks'],
      ['Tests', 'One test for each rule in a written specification'],
      ['Handed over', 'The tests, the register, the reporting layer, and the instructions that the support team uses to run it'],
    ],
    before: [
      { kind: 'system', label: 'Warehouse model' },
      { kind: 'person', label: 'One analyst', note: 'checks it against their own spreadsheet' },
      { kind: 'output', label: 'Figure to regulator' },
    ],
    after: [
      { kind: 'system', label: 'Warehouse model' },
      { kind: 'check', label: 'Tests', note: 'one for each rule' },
      { kind: 'system', label: 'Test register', note: 'and daily status, from the same run' },
      { kind: 'output', label: 'Figure to regulator', note: 'signed off against a run' },
    ],
  },
  {
    slug: 'compute-attribution',
    sector: 'Automotive',
    client: 'National automotive distributor',
    title: '842 extra hours of compute, and no upgrade needed',
    summary: 'A new ERP went live, and the reporting platform behind it started to struggle. The distributor was working out how much more capacity to buy, but changing the schedules was enough.',
    tags: ['Technical advisory', 'Microsoft Fabric', 'Cost'],
    capabilities: ['Technical advisory'],
    status: 'Delivered',
    context: ['A national distributor runs its reporting on Microsoft Fabric. When a new ERP went live, the reporting platform started to struggle in the same week.'],
    problem: [
      'They wanted to know how much more capacity to buy, but nobody could say what was using the capacity they had. Model rebuilds, batch loads and report queries all ran in the same place, often at the same time.',
    ],
    architecture: [
      'I wanted to know where the hours were going before anybody bought more. I took the week before the go-live and the week after it, and matched every hour of compute to a job and an owner. I did that separately for development and test.',
      'Then I proposed splitting the work into builds, loads and reports, each with its own schedule. Anyone who wants to add a new scheduled model has to get it approved first.',
    ],
    implementation: [
      'The answers were in the platform’s query history. In development, one family of models accounted for more than a third of the increase. In test it was mostly reports being run again, so the two needed different fixes.',
      'I recommended separating the three kinds of work, holding off on new scheduled models until somebody had approved them, and moving the jobs that overlapped the most. Buying more capacity stayed on the list in case that didn’t work.',
    ],
    outcome: ['Development had used 842 more hours of compute in one week, and 81% of that was scheduled rebuilds running into each other. Changing the schedules was enough, and they didn’t have to upgrade.'],
    figures: [
      ['842 h', 'extra development compute in one week'],
      ['81%', 'of it from scheduled rebuilds that overlapped'],
      ['0', 'capacity upgrades needed'],
    ],
    technical: [
      ['Platform', 'Microsoft Fabric warehouse and capacity metrics'],
      ['Method', 'Compute hours matched to a job, an owner and an environment, from the query history'],
      ['Handed over', 'The queries, written up so that anyone on the team can run them again, and a runbook for the next time that usage goes up'],
    ],
    before: [
      { kind: 'system', label: 'ERP go-live' },
      { kind: 'system', label: 'One shared queue', note: 'builds, loads and reports overlap' },
      { kind: 'person', label: 'Capacity owner', note: 'only sees the total' },
      { kind: 'output', label: 'Buy more capacity?' },
    ],
    after: [
      { kind: 'system', label: 'Query history' },
      { kind: 'check', label: 'Hours matched to jobs', note: 'and to an owner' },
      { kind: 'system', label: 'Three schedules', note: 'builds, loads, reports' },
      { kind: 'output', label: 'Same capacity' },
    ],
  },
  {
    slug: 'downstream-tests',
    sector: 'Mining',
    client: 'Australian miner',
    title: 'A test caught the problem before the report went out',
    summary: 'A miner added quarterly figures to its accounts, and a weekly report wasn’t built to read them. A test caught it before the report went out wrong.',
    tags: ['Data engineering', 'dbt', 'Snowflake'],
    capabilities: ['Data engineering'],
    status: 'Ongoing',
    context: ['A miner runs production accounting on dbt and Snowflake. A weekly performance report reads the same tables.'],
    problem: [
      'The accounting tables were about to get quarterly figures alongside the monthly ones. That was the right change for accounting, but any report that expected only monthly figures could have gone wrong.',
    ],
    architecture: [
      'We test the reports that read a table as well as the table itself. The weekly report has a list of the time periods that it expects, so if a new one turns up, its test fails.',
      'Every release goes to the test environment first, and it only goes to production once it has passed there.',
    ],
    implementation: [
      'When the accounting change reached the test environment, the weekly report failed. The quarterly figures were correct, so I updated the report’s list and we released the two changes together.',
    ],
    outcome: ['The weekly report never went out wrong, because we found the problem in test.'],
    technical: [
      ['Stack', 'dbt on Snowflake, with separate test and production environments'],
      ['Tests', 'Tests on the reports, for the time periods that they expect'],
      ['Handed over', 'The release steps, written down, and the tests on the reports'],
    ],
    before: [
      { kind: 'system', label: 'Accounting tables', note: 'get quarterly figures' },
      { kind: 'system', label: 'Weekly report', note: 'expects monthly' },
      { kind: 'output', label: 'Wrong totals in production' },
    ],
    after: [
      { kind: 'system', label: 'Accounting tables', note: 'get quarterly figures' },
      { kind: 'check', label: 'Report’s own test', note: 'fails in the test environment' },
      { kind: 'system', label: 'One release', note: 'tables and report together' },
      { kind: 'output', label: 'Correct report' },
    ],
  },
];

export const SECTORS = ['Manufacturing', 'Retail', 'Automotive', 'Mining'] as const;

export function casesFor(capability: string): Case[] {
  return CASES.filter((c) => c.capabilities.includes(capability));
}
