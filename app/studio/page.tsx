import { Lane } from '@root/site/Flow';
import { Band, Close, Page, PageHead } from '@root/site/ui';
import type { FlowNode } from '@root/site/work';

export const metadata = {
  title: 'Studio | Stygian Consulting',
  description: 'A studio of one principal engineer in Melbourne, working with businesses that make and move physical things. Run by William Marzella. How the studio works, and what it will not do.',
};

const LOOP = [
  ['Enter', 'Describe before building: the objective, the people, the systems, and what everyone believes the problem is.'],
  ['Map', 'People, processes, applications, data, integrations. Systems of record, and the sources of truth, which are rarely the same thing.'],
  ['Understand', 'Trace one thing end to end through the code. Where the documents and the code disagree is where the work is.'],
  ['Diagnose', 'Walk the symptom down the chain until it stops at a person or a decision.'],
  ['Find the leverage', 'The one change that moves the most downstream: a boundary, a canonical model, a manual step run five hundred times a year.'],
  ['Architect', 'Only now decide what should exist. The simplest shape that moves the constraint.'],
  ['Implement', 'The smallest correct change, in your stack, through your release process.'],
  ['Stabilise', 'Tests, alerts and a known answer, so a break announces itself.'],
  ['Document', 'The runbook and the recordings, for whoever runs it next.'],
  ['Exit', 'It runs without me.'],
];

const INPUTS: FlowNode[] = [
  { kind: 'system', label: 'Machine telemetry' },
  { kind: 'system', label: 'Events and transactions' },
  { kind: 'person', label: 'Records people enter' },
  { kind: 'system', label: 'AI agent', note: 'reads all three' },
];

const FIND: FlowNode[] = [
  { kind: 'system', label: 'Detect', note: 'a figure looks wrong' },
  { kind: 'check', label: 'Correlate', note: 'two independent sources compared' },
  { kind: 'system', label: 'Trace', note: 'back to where it went wrong' },
  { kind: 'output', label: 'Explain', note: 'the finding in plain words' },
];

const FIX: FlowNode[] = [
  { kind: 'output', label: 'Recommend', note: 'one proposed action' },
  { kind: 'person', label: 'Sign', note: 'a named person approves it' },
  { kind: 'system', label: 'Act', note: 'only once it is signed' },
  { kind: 'output', label: 'Audit', note: 'who signed, and the result' },
];

const PRINCIPLES = [
  ['Deterministic at the edges', 'Code watches and code acts. A model judges or drafts in between. Nothing material merges without a person’s sign-off.'],
  ['A known answer first', 'Every build starts from a figure somebody has already signed. That figure tests the build, and later it tests the agent.'],
  ['Runs in your accounts', 'The work runs in your accounts, under roles you create. I ship code and hold none of your data.'],
  ['No retainer. You own it.', 'What stays behind is the system, its checks and a runbook. There is no retainer to keep a problem alive.'],
];

const QUESTIONS = [
  'What do you do differently when this number moves?',
  'Which figure do you check it against?',
  'When two reports disagree, which one do you believe?',
  'When was it last wrong, and how did you find out?',
  'Who has to agree before this definition changes?',
];

export default function Studio() {
  return (
    <Page active="Studio">
      <PageHead
        picture="studio"
        heading="One principal engineer."
        lede="A studio of one principal engineer, working with businesses that make and move physical things. I’m William Marzella, its founder. The person who diagnoses your system is the person who designs and builds the fix."
      />

      <Band label="Principal">
        <div className="split">
          <h2 className="headline">Mechanical engineer first, then seven years in data.</h2>
          <div className="prose">
            <p>I trained as a mechanical engineer and moved into data in 2019, partly through sales engineering. I’ve spent the years since building and running data platforms, three of them in the United States. Recent work includes quoting and ordering software for Alfab, a made-to-order glass and window manufacturer, regulatory compliance reporting for an automotive distributor and operational data in mining.</p>
            <p>The sales engineering counts for more each year. The job there was to hear what somebody needed before they could specify it, then build the thing that matched. That is most of what is left of engineering work once a model writes the code.</p>
          </div>
        </div>
      </Band>

      <Band label="Philosophy">
        <div className="split">
          <h2 className="headline">Somewhere in the operation, a person is the system.</h2>
          <div className="prose">
            <p>In most operations a person, and no system, is the last check before a number goes out. They remember which contractor reports late, which reading looks wrong in March, which of four spreadsheets is the real one. Nobody planned it. It grew around a gap.</p>
            <p>That person is why things mostly work. They are also why nothing can be handed over, why nobody can take a month off, and why numbers drift for years before anybody notices.</p>
            <p>I find that gap and engineer the system that closes it. One question usually locates it: what does someone check by hand every week, and what happens the week they don’t?</p>
          </div>
        </div>
      </Band>

      <Band label="Method">
        <div className="stack">
          <h2 className="headline">Ten stages. Code is the seventh.</h2>
          <p className="lede">I look for the person who catches the mistakes, then build the check so it doesn’t depend on them.</p>
          <ol className="steps">
            {LOOP.map(([name, body]) => (
              <li key={name}>
                <h3 className="title">{name}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
          <figure className="fig">
            <figcaption>What the finished system does when a number goes wrong</figcaption>
            <Lane name="What it reads" nodes={INPUTS} apart />
            <Lane name="Finding the fault" nodes={FIND} />
            <Lane name="Fixing it" nodes={FIX} />
          </figure>
        </div>
      </Band>

      <Band label="Principles">
        <div className="cells">
          {PRINCIPLES.map(([name, body]) => (
            <div key={name} className="cell">
              <h3 className="title">{name}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band label="Where the work went">
        <div className="split">
          <h2 className="headline">Typing the code used to hide what the job was.</h2>
          <div className="prose">
            <p>Models write most of the code I used to write, and they write it faster. I let them. What a model cannot tell you is that the number is true, because true means finance, the plant and the plan all agree with it, and that agreement lives in people.</p>
            <p>So the technical skill moved from writing to checking. I read a result for its grain, its joins and how it rolls up, and hold it against a figure somebody has already signed. I look at the numbers before the code, and open the code when the numbers are wrong.</p>
            <p>The other half is getting the meaning out of people, which is slower than any build. Five questions do most of the asking.</p>
            <ul className="bullets">
              {QUESTIONS.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
            <p className="dim">Part of the field calls this data intelligence engineering. A vendor coined the name. The work is what was left when the typing got cheap.</p>
          </div>
        </div>
      </Band>

      <Close heading="Want the principal on your problem?" />
    </Page>
  );
}
