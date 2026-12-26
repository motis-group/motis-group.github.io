import Mesh from '@root/site/Mesh';
import Plate, { plate } from '@root/site/Plate';
import { CAPABILITIES } from '@root/site/capabilities';
import { Band, Close, Go, Label, Page } from '@root/site/ui';
import { CASES } from '@root/site/work';

const TITLE = 'Stygian Consulting: systems for businesses that make and move physical things';
const DESCRIPTION =
  'Stygian Consulting is a one-engineer studio in Melbourne. I find the work that only one person knows how to do, or that your people retype between quotes, orders, stock and accounts. Then I build the system that does it for them.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION },
};

const STEPS = [
  'I watch how a job moves through your business.',
  'We pick the one hand‑off costing you the most, and agree on what right looks like.',
  'I build the fix and check it against a figure you already trust.',
  'You get the system and the instructions to run it without me.',
];

const PROOF = ['Runs in your accounts. I hold none of your data.', 'Checked against a figure you trust before I hand it over.', 'No retainer. You own it.'];

const find = (slug: string) => CASES.find((c) => c.slug === slug)!;
const SMALL = find('store-data-model');
const NATIONAL = ['regulatory-test-suite', 'grade-rollup'].map(find);

export default function Home() {
  const lead = find('quote-to-order');
  return (
    <Page home>
      <section className="hero">
        <div className="wrap">
          <h1 className="headline">Your business shouldn’t depend on what one person remembers.</h1>
          {plate('hero') ? <Plate name="hero" eager /> : <Mesh />}
          <div className="hero-copy">
            <p className="lede">
              Stygian Consulting is a one-engineer studio in Melbourne for businesses that make and move physical things. I find the work that only one person knows how to do, or that your people retype between quotes, orders, stock and accounts. Then I build the system that does it for them.
            </p>
            <div className="actions">
              <Go href="/work/">Explore the work</Go>
              <Go href="/contact/" ghost>
                Start a conversation
              </Go>
            </div>
          </div>
        </div>
      </section>

      <Band>
        <div className="split">
          <div className="stack">
            <Label>{lead.client}</Label>
            <h2 className="headline">{lead.title}</h2>
          </div>
          <div className="stack">
            <p className="lede">I built them an app. They draw the piece of glass on screen, the app works out the price from the drawing, and it prints the quote and raises the order. It took about two weeks to get from the first call to the first real quote.</p>
            {lead.quote ? (
              <blockquote>
                <p className="title">“{lead.quote.words}”</p>
                <Label>{lead.quote.by}</Label>
              </blockquote>
            ) : null}
            <p>
              <a href={`/work/${lead.slug}/`}>Read the case</a>
            </p>
          </div>
        </div>
      </Band>

      <Band label="Results">
        <div className="figures">
          {CASES.map((c) =>
            c.result ? (
              <a key={c.slug} className="cell" href={`/work/${c.slug}/`}>
                <p className="num">{c.result[0]}</p>
                <p>{c.result[1]}</p>
              </a>
            ) : null
          )}
        </div>
      </Band>

      <Band label="Capabilities">
        <div className="stack">
          <h2 className="headline">Five problems I fix.</h2>
          <div className="cells three">
            {CAPABILITIES.map((c) => (
              <a key={c.id} className="cell" href={`/capabilities/#${c.id}`}>
                <h3 className="title">{c.name}</h3>
                <p>{c.short}</p>
              </a>
            ))}
          </div>
        </div>
      </Band>

      <Band label="Selected work">
        <div className="stack">
          <h2 className="headline">What I’ve built for other businesses.</h2>
          <a className="cell split" href={`/work/${SMALL.slug}/`}>
            <Plate name={`work-${SMALL.slug}`} />
            <div>
              <h3 className="title">{SMALL.title}</h3>
              <p>{SMALL.summary}</p>
              <Label>{SMALL.client}</Label>
            </div>
          </a>
          <p className="title">The same problems at national scale.</p>
          <div className="split">
            {NATIONAL.map((c) => (
              <a key={c.slug} className="cell" href={`/work/${c.slug}/`}>
                <Plate name={`work-${c.slug}`} />
                <h3 className="title">{c.title}</h3>
                <p>{c.summary}</p>
                <Label>{c.client}</Label>
              </a>
            ))}
          </div>
          <blockquote>
            <p className="title">“We’ve had others in similar positions, but the combination of capability, ownership and reliability you’ve brought has made you someone we genuinely want to retain.”</p>
            <Label>A client at an Australian miner</Label>
          </blockquote>
          <div className="actions">
            <Go href="/work/" ghost>
              All the case studies
            </Go>
          </div>
        </div>
      </Band>

      <Band label="Approach">
        <div className="stack">
          <h2 className="headline">One hand‑off at a time.</h2>
          <ol className="steps">
            {STEPS.map((step) => (
              <li key={step}>
                <h3 className="title">{step}</h3>
              </li>
            ))}
          </ol>
          <p className="dim">
            I don’t write any code until step three. <a href="/studio/">How I work</a>
          </p>
        </div>
      </Band>

      <Band label="Why now">
        <div className="split">
          <h2 className="headline">Software is cheap to write now.</h2>
          <div className="prose">
            <p>Knowing what it should do, and proving it does it, is the work.</p>
            <p>I can get an AI model to write a query or an integration in a few minutes. It has no way of knowing which of your two systems is right, or which number your board goes by.</p>
            <p>So I spend most of a job talking to the people who do the work, and then checking what I built. I use the models for the code in between.</p>
            <p>An AI model won’t wear the cost if the job goes wrong. I quote a fixed price, and if it’s harder than I thought, I pay for that. If something I built turns out to be wrong in the 30 days after I finish, I fix it for free.</p>
            <p>
              <a href="/capabilities/#use-ai">Can’t you just use AI for this?</a>
            </p>
          </div>
        </div>
      </Band>

      <Band>
        <ul className="cells">
          {PROOF.map((line) => (
            <li key={line} className="title">
              {line}
            </li>
          ))}
        </ul>
      </Band>

      <Close heading="Tell me the job that only one person can do." />
    </Page>
  );
}
