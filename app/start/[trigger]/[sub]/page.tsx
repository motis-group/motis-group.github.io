import LeafProse from '@root/site/LeafProse';
import { Band, Go, Label, MAIL, Page } from '@root/site/ui';
import { LEAVES, PROBLEMS, type Problem } from '@root/site/leaves';

type Params = Promise<{ trigger: string; sub: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return LEAVES.map(({ trigger, sub }) => ({ trigger, sub }));
}

async function leaf(params: Params) {
  const { trigger, sub } = await params;
  return LEAVES.find((l) => l.trigger === trigger && l.sub === sub)!;
}

export async function generateMetadata({ params }: { params: Params }) {
  return { title: `${(await leaf(params)).symptom.option} | Stygian Consulting` };
}

function Row({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className="row">
      <Label>{name}</Label>
      {children}
    </div>
  );
}

function Prose({ paragraphs, children }: { paragraphs: string[]; children?: React.ReactNode }) {
  return (
    <div className="prose">
      {paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
      {children}
    </div>
  );
}

function Answer({ problem, check = problem.check, fix = problem.fix, proof = problem.proof, id }: { problem: Problem; check?: string[]; fix?: string[]; proof?: Problem['proof']; id: string }) {
  return (
    <>
      <Row name="Check it yourself">
        <Prose paragraphs={check} />
      </Row>
      <Row name="What I’d do">
        <LeafProse problem={id} paragraphs={fix} />
      </Row>
      <Row name="From my own work">
        <Prose paragraphs={[proof.text]}>
          <p>
            <a href={`/work/${proof.slug}/`}>Read the case</a>
          </p>
        </Prose>
      </Row>
    </>
  );
}

export default async function Leaf({ params }: { params: Params }) {
  const { symptom, paragraphs, ask } = await leaf(params);
  const { option, problem, check, fix, proof } = symptom;
  return (
    <Page active="Contact">
      <section className="band head">
        <div className="wrap stack">
          <Label>{option}</Label>
          <h1 className="headline">{problem ? PROBLEMS[problem].name : 'Check for these five problems.'}</h1>
        </div>
      </section>
      <Band>
        <div className="rows">
          <Row name={problem ? 'What’s going on' : 'Before you start'}>
            {problem ? <Prose paragraphs={paragraphs} /> : <LeafProse paragraphs={paragraphs} />}
          </Row>
          {problem ? (
            <Answer id={problem} problem={PROBLEMS[problem]} check={check} fix={fix} proof={proof} />
          ) : (
            Object.values(PROBLEMS).map((p) => (
              <Row key={p.name} name={p.name}>
                <Prose paragraphs={p.check} />
              </Row>
            ))
          )}
        </div>
      </Band>
      <section className="band">
        <div className="wrap stack">
          <h2 className="headline">If this sounds like you, write to me.</h2>
          <p className="lede">{ask}</p>
          <div className="actions">
            <Go href={MAIL}>automation@motis.group</Go>
          </div>
        </div>
      </section>
    </Page>
  );
}
