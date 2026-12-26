import { Band, Close, Page, PageHead } from '@root/site/ui';

export const metadata = {
  title: 'William Marzella, principal engineer in Melbourne | Stygian Consulting',
  description: 'A studio of one principal engineer in Melbourne, working with businesses that make and move physical things. Who I am, how a job runs, and what you keep when it’s done.',
};

const STAGES = [
  ['Look', 'I follow one order or one number through the business, from the person who types it in to the person who relies on it. I write down who does what, and which system people actually trust.'],
  ['Find the cause', 'I keep asking why until I get to the decision or the habit behind the problem. It might be one manual step that somebody does five hundred times a year.'],
  ['Build', 'I make the smallest change that works, in the tools you already use. Then I check it against a figure that somebody has already signed.'],
  ['Hand over', 'I write the instructions and record the walkthroughs for whoever runs it next. Your team runs it from there.'],
];

const KEEP = [
  ['It runs in your accounts', 'Everything runs in accounts that you own, with access that you give me and can take away. I send you code, and I don’t hold any of your data.'],
  ['You get everything I made', 'You keep the system, the checks and the instructions for running it. Another engineer could pick it up from those.'],
  ['It tells you when it breaks', 'The checks keep running after I’ve gone. If a number looks wrong or a job doesn’t run, your team gets an alert.'],
];

const QUESTIONS = [
  'What do you do differently when this number moves?',
  'Which figure do you check it against?',
  'When two reports disagree, which one do you believe?',
  'When was it last wrong, and what did it cost you?',
  'Who has to agree before this definition changes?',
];

export default function Studio() {
  return (
    <Page active="Studio">
      <PageHead
        picture="studio"
        heading="One principal engineer."
        lede="I’m William Marzella, and I work with businesses that make and move physical things. If you hire Stygian Consulting you get me, from the first conversation to the handover."
      />

      <Band>
        <div className="split">
          <div className="stack">
            <h2 className="headline">Mechanical engineer first, then seven years in data.</h2>
            <img className="portrait" src="/images/william.jpg" alt="William Marzella" width={410} height={460} />
          </div>
          <div className="prose">
            <p>I trained as a mechanical engineer and moved into data in 2019, partly through sales engineering. I spent three of the years since in the United States.</p>
            <p>I built the app that Alfab, an automotive and marine window manufacturer, uses to price its glass and turn quotes into orders. I turned one analyst’s check on a federal compliance figure into tests that a car distributor’s support team runs without me. I found out why some of a miner’s ore grades were coming out far too high, and fixed them.</p>
            <p>The sales engineering still helps. A customer would know that something was wrong but not what they wanted built, so I’d work it out with them and then build it. That’s most of my job now too.</p>
            <p>
              <a href="https://www.linkedin.com/in/williammarzella/">Look me up on LinkedIn</a>
            </p>
          </div>
        </div>
      </Band>

      <Band>
        <div className="stack">
          <h2 className="headline">What if you’re not around?</h2>
          <p className="lede">It’s a fair question, because most of my work is fixing businesses that depend on one person. I build every job so that you don’t end up depending on me.</p>
          <div className="cells">
            {KEEP.map(([name, body]) => (
              <div key={name} className="cell">
                <h3 className="title">{name}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </Band>

      <Band>
        <div className="stack">
          <h2 className="headline">How a job runs.</h2>
          <ol className="steps">
            {STAGES.map(([name, body]) => (
              <li key={name}>
                <h3 className="title">{name}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Band>

      <Band>
        <div className="split">
          <h2 className="headline">Five questions I’ll ask you.</h2>
          <div className="prose">
            <p>Finding out what people mean by a number usually takes longer than building anything. These are the questions I ask most.</p>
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
