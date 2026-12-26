import Flow from '@root/site/Flow';
import Plate from '@root/site/Plate';
import { Band, Close, Label, Page } from '@root/site/ui';
import { CAPABILITIES } from '@root/site/capabilities';
import { CASES } from '@root/site/work';

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return CASES.map(({ slug }) => ({ slug }));
}

async function find(params: Params) {
  const { slug } = await params;
  const index = CASES.findIndex((c) => c.slug === slug);
  return { item: CASES[index], index };
}

export async function generateMetadata({ params }: { params: Params }) {
  const { item } = await find(params);
  return { title: `${item.title} | Stygian Consulting`, description: item.summary };
}

function Part({ name, paragraphs }: { name: string; paragraphs: string[] }) {
  return (
    <div className="row">
      <Label>{name}</Label>
      <div className="prose">
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </div>
  );
}

export default async function CaseStudy({ params }: { params: Params }) {
  const { item, index } = await find(params);
  const next = CASES[(index + 1) % CASES.length];
  return (
    <Page active="Work">
      <section className="band head">
        <div className="wrap">
          <h1 className="headline">
            {item.title}
          </h1>
          <Plate name={`work-${item.slug}`} eager />
          <p className="lede">{item.summary}</p>
          <dl className="meta">
            <div>
              <dt className="label">Client</dt>
              <dd>{item.client}</dd>
            </div>
            <div>
              <dt className="label">Capabilities</dt>
              <dd>
                {CAPABILITIES.filter((c) => item.capabilities.includes(c.label)).map((c) => (
                  <a key={c.id} className="line" href={`/capabilities/#${c.id}`}>
                    {c.name}
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt className="label">Status</dt>
              <dd>{item.status}</dd>
            </div>
          </dl>
        </div>
      </section>

      {item.quote ? (
        <Band>
          <blockquote>
            <p className="title">“{item.quote.words}”</p>
            <Label>{item.quote.by}</Label>
          </blockquote>
        </Band>
      ) : null}

      {item.figures ? (
        <Band>
          <div className="figures">
            {item.figures.map(([num, label]) => (
              <div key={label} className="figure">
                <p className="num">{num}</p>
                <p className="label">{label}</p>
              </div>
            ))}
          </div>
        </Band>
      ) : null}

      <Band>
        <div className="rows">
          <Part name="The business" paragraphs={item.context} />
          <Part name="The problem" paragraphs={item.problem} />
          {item.architecture ? <Part name="What I designed" paragraphs={item.architecture} /> : null}
        </div>
        <div className="between">
          <Flow item={item} />
        </div>
        <div className="rows">
          <Part name="What I built" paragraphs={item.implementation} />
          <Part name="What changed" paragraphs={item.outcome} />
          <div className="row">
            <Label>Technical details</Label>
            <dl className="spec">
              {item.technical.map(([k, v]) => (
                <div key={k}>
                  <dt className="label">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Band>

      <Band label="Next case">
        <div className="cells">
          <a className="cell" href={`/work/${next.slug}/`}>
            <Plate name={`work-${next.slug}`} />
            <h2 className="title">{next.title}</h2>
            <p>{next.summary}</p>
          </a>
        </div>
      </Band>

      <Close heading="Do you have a problem like this one?" />
    </Page>
  );
}
