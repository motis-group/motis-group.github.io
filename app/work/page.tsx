import Plate from '@root/site/Plate';
import { Band, Close, Label, Page, PageHead } from '@root/site/ui';
import { CASES } from '@root/site/work';

export const metadata = {
  title: 'Case studies in quoting, reporting and integration | Stygian Consulting',
  description: 'Case studies from manufacturing, retail, automotive, mining and a few other places. What was wrong, what I built and what changed.',
};

export default function Work() {
  return (
    <Page active="Work">
      <PageHead heading="Work I’ve done." lede="I’ve left most of the clients’ names out. Each case says what was wrong, what I built and what changed. Where a figure is an estimate, I say “about”." />
      <Band>
        <div className="cells">
          {CASES.map((c) => (
            <a key={c.slug} className="cell" href={`/work/${c.slug}/`}>
              <Plate name={`work-${c.slug}`} />
              <h2 className="title">{c.title}</h2>
              <p>{c.summary}</p>
              <Label>
                {c.client}. {c.tags.join(', ')}.
              </Label>
            </a>
          ))}
        </div>
      </Band>
      <Close heading="Does one of these sound familiar?" />
    </Page>
  );
}
