import Mesh from '@root/site/Mesh';
import Plate, { plate } from '@root/site/Plate';
import { CAPABILITIES } from '@root/site/capabilities';
import { Band, Close, Go, Label, Page } from '@root/site/ui';
import { CASES } from '@root/site/work';

const TITLE = 'Stygian Consulting: systems for businesses that make and move physical things';
const DESCRIPTION =
  'Stygian Consulting is a one-engineer studio in Melbourne. I find where work gets carried by hand between your quotes, orders, stock and accounts, then build the system that carries it for you.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION },
};

const STEPS = [
  'I watch how a job moves through your business.',
  'We pick the one hand‑off costing you the most.',
  'I build the fix and check it against a figure you already trust.',
  'You get the system and the instructions to run it without me.',
];

const PROOF = ['Runs in your accounts. I hold none of your data.', 'Checked against a figure you’ve signed before handover.', 'No retainer. You own it.'];

const find = (slug: string) => CASES.find((c) => c.slug === slug)!;
const NATIONAL = ['regulatory-test-suite', 'compute-attribution'].map(find);

export default function Home() {
  const lead = find('quote-to-order');
  return (
    <Page home>
      <section className="hero">
        <div className="wrap">
          <h1 className="headline">Your business shouldn’t depend on someone retyping the same job.</h1>
          {plate('hero') ? <Plate name="hero" eager /> : <Mesh />}
          <div className="hero-copy">
            <p className="lede">
              Stygian Consulting is a one-engineer studio in Melbourne for businesses that make and move physical things. I find where work gets carried by hand between your quotes, orders, stock and accounts, then build the system that carries it for you.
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
            <p className="lede">I built software for Alfab where the piece of glass is drawn on screen, priced from the drawing, and carried through to a printed quote and an order.</p>
            <p>
              <a href={`/work/${lead.slug}/`}>Read the case</a>
            </p>
          </div>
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
          <h2 className="headline">Built inside operations that were already running.</h2>
          <a className="cell split" href={`/work/${lead.slug}/`}>
            <Plate name={`work-${lead.slug}`} />
            <div>
              <h3 className="title">{lead.title}</h3>
              <p>{lead.summary}</p>
              <Label>{lead.client}</Label>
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
          <div className="actions">
            <Go href="/work/" ghost>
              All six case studies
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
            Code is the third step of four. <a href="/studio/">How the studio works</a>
          </p>
        </div>
      </Band>

      <Band label="Why now">
        <div className="split">
          <h2 className="headline">Software is cheap to write now.</h2>
          <div className="prose">
            <p>Knowing what it should do, and proving it does it, is the work.</p>
            <p>A model can produce a pipeline, a query or an integration in minutes. It cannot tell you which number the board relies on, which of two systems is right, or what your people mean by a word.</p>
            <p>So the engineering that still costs something happens before the code and after it: finding what the operation needs the system to do, and proving that what was built is right. That is the work I do, and I use the models for the part in between.</p>
            <p>
              <a href="/capabilities/#ai">What a model does not solve</a>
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

      <Close heading="Tell me the job that gets typed twice." />
    </Page>
  );
}
