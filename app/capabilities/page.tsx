import { CAPABILITIES, STACK } from '@root/site/capabilities';
import { Band, Close, Page, PageHead } from '@root/site/ui';
import { casesFor } from '@root/site/work';

export const metadata = {
  title: 'Workflow automation, integration and data engineering | Stygian Consulting',
  description: 'Jobs that rely on one person, orders typed into three systems, reports that don’t agree, work that waits on an expert, and software you are about to buy: what I build for each.',
};

const ASK = [
  ['What figure will you check it against?', 'It should be one that somebody in your business has already signed. If you don’t have one, agreeing on it is the first job.'],
  ['Who can run it once you’ve gone?', 'You want to hear the name of somebody on your team, and to see the instructions that they’ll use.'],
  ['Who pays if it’s harder than you thought?', 'If the answer is you, get a limit in writing before they start.'],
  ['What would you tell me not to build?', 'Somebody who has looked at how you work will have an answer. One distributor was pricing an upgrade, and changing the schedules was enough.'],
];

export default function Capabilities() {
  return (
    <Page active="Capabilities">
      <PageHead picture="capabilities" heading="What I build." lede="Five problems, and what I build to fix each one. The tools I use are at the bottom of the page." />

      <Band>
        <div className="rows">
          {CAPABILITIES.map((c) => (
            <div key={c.id} id={c.id} className="row">
              <div>
                {c.id === 'integration' ? <span id="architecture" /> : null}
                <h2 className="title">{c.name}</h2>
                <p className="dim">{c.label}</p>
              </div>
              <div className="stack">
                <p className="lede">{c.solves}</p>
                <ul className="bullets">
                  {c.builds.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {c.proof ? <p className="dim">{c.proof}</p> : null}
                {casesFor(c.label).length ? (
                  <p className="dim">
                    Shown in:{' '}
                    {casesFor(c.label).map((k, j) => (
                      <span key={k.slug}>
                        {j ? ', ' : ''}
                        <a href={`/work/${k.slug}/`}>{k.title}</a>
                      </span>
                    ))}
                  </p>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </Band>

      <Band>
        <div className="stack">
          <h2 id="use-ai" className="headline">Can’t you just use AI for this?</h2>
          <div className="prose">
            <p>Sometimes you can, and I’ll tell you when. But AI only knows what your business has written down or put in a system. If sales and finance mean different things by “order”, or only one person knows why a figure looks wrong every March, the AI will still give you an answer. It will look right, and you won’t know that it isn’t.</p>
            <p>I’d sort that out first. Then AI has something reliable to work from.</p>
            <p>
              <a href="/start/">Answer three questions</a> to see which problem you have.
            </p>
          </div>
        </div>
      </Band>

      <Band>
        <div className="stack">
          <h2 className="headline">Do I have to fix everything at once?</h2>
          <div className="prose">
            <p>No. I’d start with the one or two places where a mistake costs you most, such as a quote, an invoice or a figure that goes to a regulator. We’d agree on what each number means and who looks after it, and I’d check it against a figure you already trust.</p>
            <p>Your everyday reports come next, if you want them. They’d use the same numbers, so they’d agree with each other.</p>
            <p>I’d leave the one-off questions to your own people. They can use the same numbers, but I don’t check what they do with them.</p>
          </div>
        </div>
      </Band>

      <Band>
        <div className="stack">
          <h2 className="headline">How do you tell if somebody’s any good at this?</h2>
          <p className="lede">Ask these four questions of anyone you might hire, including me.</p>
          <div className="split">
            {ASK.map(([question, answer]) => (
              <div key={question} className="cell">
                <h3 className="title">{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </Band>

      <Band label="Delivery">
        <div className="rows">
          <div className="row">
            <h2 className="title">A first look</h2>
            <div className="prose">
              <p>I look at how your system runs before I quote anything. It’s free for a small business, and a fixed price for a large or regulated one. <a href="/contact/">How to start</a></p>
            </div>
          </div>
          <div className="row">
            <h2 className="title">A fixed-price build</h2>
            <div className="prose">
              <p>I scope the build from what I found. A first job for a small business costs between $1,500 and $5,000 plus GST, and you get the exact price before I start. If it turns out to be harder than I thought, I wear the cost. If I find something outside the scope, I stop and quote that separately. If something I built turns out to be wrong in the 30 days after I finish, I fix it for free.</p>
            </div>
          </div>
          <div className="row">
            <h2 className="title">No retainer</h2>
            <div className="prose">
              <p>If you paid me by the month I’d have a reason to keep the work manual, and I’m there to get rid of it. If you want something else built on the same systems, it costs less than the first job, because the code already connects to them.</p>
            </div>
          </div>
          <div className="row">
            <h2 className="title">Work I turn down</h2>
            <div className="prose">
              <p>I turn down work where the only check is somebody’s taste, because I can’t write a test for it. I also turn down work where an AI model would change things in your systems with no code checking it first.</p>
            </div>
          </div>
        </div>
      </Band>

      <Band label="Stack">
        <p className="stackline">{STACK}</p>
      </Band>

      <Close heading="Not sure which of these is yours?">
        <p className="lede">
          Answer <a href="/start/">three questions</a> and I’ll point you to the right page, or write and tell me about it.
        </p>
      </Close>
    </Page>
  );
}
