import { CAPABILITIES, RINGS, STACK, UNSOLVED } from '@root/site/capabilities';
import { Band, Close, Page, PageHead } from '@root/site/ui';
import { casesFor } from '@root/site/work';

export const metadata = {
  title: 'Capabilities | Stygian Consulting',
  description: 'Jobs that rely on one person, orders typed into three systems, reports that don’t agree, work that waits on an expert, and software you are about to buy: what I build for each.',
};

export default function Capabilities() {
  return (
    <Page active="Capabilities">
      <PageHead picture="capabilities" heading="What I build." lede="Five capabilities, each named for the problem it removes. The tools are listed last because they are the cheapest part." />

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

      <Band label="Where AI stops">
        <div className="stack">
          <h2 className="headline">Six problems a model does not solve for you.</h2>
          <p className="lede">Each was there before the agents arrived. An agent makes it show sooner, to more people.</p>
          <div className="cells">
            {UNSOLVED.map(([title, body]) => (
              <div key={title} className="cell">
                <h3 className="title">{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </Band>

      <Band label="Where the care goes">
        <div className="stack">
          <h2 className="headline">Care in proportion to the damage a mistake can do.</h2>
          <ol className="steps">
            {RINGS.map(([title, body]) => (
              <li key={title}>
                <h3 className="title">{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Band>

      <Band label="Delivery">
        <div className="rows">
          <div className="row">
            <h2 className="title">A first look</h2>
            <div className="prose">
              <p>For a small operation, twenty minutes with read-only access, and I say what I found whether or not there is a job in it. For a large or regulated one, a paid discovery against a named system, fixed price and fixed length, ending in a written finding.</p>
            </div>
          </div>
          <div className="row">
            <h2 className="title">A fixed-price build</h2>
            <div className="prose">
              <p>Scoped from what I found and quoted before anything starts. If it runs harder than I estimated, that is mine to wear. Anything I find outside the scope I stop and quote separately.</p>
            </div>
          </div>
          <div className="row">
            <h2 className="title">No retainer</h2>
            <div className="prose">
              <p>Work priced by the month has to stay manual to stay billable, and the point is to delete the manual work. Further builds on the same systems cost less than the first, because the code already touches them.</p>
            </div>
          </div>
          <div className="row">
            <h2 className="title">Work I turn down</h2>
            <div className="prose">
              <p>Work where the only check is somebody’s taste, because if pass and fail cannot be written down there is nothing for software to catch. And work where a model acts on your systems with no code between its judgement and the act.</p>
            </div>
          </div>
        </div>
      </Band>

      <Band label="Stack">
        <p className="stackline">{STACK}</p>
      </Band>

      <Close heading="Not sure which of these is yours?">
        <p className="lede">
          <a href="/start/">Three questions</a> will place it, or describe the problem directly.
        </p>
      </Close>
    </Page>
  );
}
