import { Lane } from '@root/site/Flow';
import { Band, Close, Page, PageHead } from '@root/site/ui';
import type { FlowNode } from '@root/site/work';

export const metadata = {
  title: 'Studio | Stygian Consulting',
  description: 'A studio of one principal engineer in Melbourne, working with businesses that make and move physical things. Who I am and how I work.',
};

const LOOP = [
  ['Enter', 'Before I build anything I write down what the business is trying to do, who is involved, which systems they use, and what everyone thinks the problem is.'],
  ['Map', 'I draw up who does what, in which application, and where the data goes next. The official system of record is often not the one that people trust.'],
  ['Understand', 'I follow one order or one number all the way through the code. The trouble is usually in a place where the code and the documents say different things.'],
  ['Diagnose', 'I keep asking why it happens until I get to the decision or the habit that causes it.'],
  ['Choose the fix', 'I pick the one change that will help the most. It might be a manual step that somebody does five hundred times a year.'],
  ['Architect', 'Then I decide what to build, and I keep it as simple as the problem allows.'],
  ['Implement', 'I make the smallest change that works. It’s written in the tools you already use and goes out through your normal release process.'],
  ['Stabilise', 'I add tests and alerts, and I check the result against an answer that we already know, so you hear about it when something breaks.'],
  ['Document', 'I write the runbook and record the walkthroughs for whoever runs it next.'],
  ['Exit', 'I hand over the system, the checks and the runbook, and your team runs it from there.'],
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
  ['Deterministic at the edges', 'Ordinary code collects the data and ordinary code makes the change. If there’s an AI model, it sits in the middle, where it can suggest or draft something. A person signs off anything that matters.'],
  ['A known answer first', 'Before I build anything I ask for a figure that somebody has already signed. I test the build against it, and if you add an AI agent later, I test that against it too.'],
  ['Runs in your accounts', 'Everything runs in your accounts, under roles that you create. I send you code, and I don’t hold any of your data.'],
  ['No retainer. You own it.', 'You keep the system, the checks and the runbook. I don’t charge a monthly fee, so there’s nothing in it for me if the problem drags on.'],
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
        lede="A studio of one principal engineer, working with businesses that make and move physical things. I’m William Marzella, and I founded it. If you hire the studio you get me, from the first conversation to the handover."
      />

      <Band label="Principal">
        <div className="split">
          <h2 className="headline">Mechanical engineer first, then seven years in data.</h2>
          <div className="prose">
            <p>I trained as a mechanical engineer and moved into data in 2019, partly through sales engineering. I’ve spent the years since building and running data platforms, three of them in the United States. Recent work includes quoting and ordering software for Alfab, an automotive and marine window manufacturer, regulatory compliance reporting for an automotive distributor and operational data in mining.</p>
            <p>The sales engineering still helps. A customer would know that something was wrong but not what they wanted built, so I’d work it out with them and then build it. That’s most of my job now too, because an AI model can write a lot of the code.</p>
          </div>
        </div>
      </Band>

      <Band label="Philosophy">
        <div className="split">
          <h2 className="headline">There’s usually one person holding it all together.</h2>
          <div className="prose">
            <p>In most businesses the last check before a number goes out is a person. They remember that one contractor always reports late, that a reading looks wrong every March, and which of the four spreadsheets is the real one. Nobody planned it that way.</p>
            <p>Things mostly work because of that person. But they can’t take a month off, and they can’t hand the job to anybody else, because half of it was never written down.</p>
            <p>So I look for them first. I ask what somebody checks by hand every week, and what happens in a week when they don’t. Then I build something that does the checking for them.</p>
          </div>
        </div>
      </Band>

      <Band label="Method">
        <div className="stack">
          <h2 className="headline">The ten stages of a job.</h2>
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

      <Band label="Working with AI">
        <div className="split">
          <h2 className="headline">How I use AI, and how I check it.</h2>
          <div className="prose">
            <p>AI models write most of the code that I used to write, and they’re faster at it, so I let them. They can’t tell me whether a number is true. For that I need finance, the plant and whoever owns the plan to agree on it.</p>
            <p>I look at the numbers before I look at the code. I check what each row stands for, how the tables were joined and how the daily figures add up to the monthly one, and I compare the total with a figure that somebody has already signed. If it’s wrong, I open the code.</p>
            <p>Finding out what people mean by a number takes longer than building anything. These are the five questions I ask most.</p>
            <ul className="bullets">
              {QUESTIONS.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      <Close heading="Want me to take a look?" />
    </Page>
  );
}
