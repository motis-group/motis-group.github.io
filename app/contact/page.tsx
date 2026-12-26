import { Band, Go, Label, MAIL, Page, PageHead } from '@root/site/ui';

export const metadata = {
  title: 'Contact William Marzella | Stygian Consulting',
  description: 'Tell me the job that only one person can do, or the number nobody trusts. I reply myself, and I’ll tell you whether I can help.',
};

const SEND = [
  'The job, and who depends on it',
  'What goes wrong, or what somebody checks by hand',
  'Who would find out if it was wrong for a week',
  'Any deadline, such as an audit, a go-live or somebody leaving',
];

export default function Contact() {
  return (
    <Page active="Contact">
      <PageHead picture="contact" heading="Write to me." lede="I read and answer every email myself, and I’ll tell you whether I can help." />

      <Band>
        <div className="split">
          <div className="stack">
            <h2 className="headline address">automation@motis.group</h2>
            <p className="title">
              Or ring me on <a href="tel:+61413414869">0413 414 869</a>
            </p>
            <div className="actions">
              <Go href={MAIL}>Start a conversation</Go>
            </div>
            <p className="dim">William Marzella, Melbourne, Australia</p>
          </div>
          <div className="stack">
            <Label>What to put in a first email</Label>
            <ul className="bullets">
              {SEND.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      <Band label="Where to start">
        <div className="cells">
          <div className="cell">
            <h3 className="title">You run a small business</h3>
            <p>For a small business, the first look is free. Give me read-only access for twenty minutes and I’ll tell you what I found, whether or not there’s a job in it. A first job for a small business costs between $1,500 and $5,000 plus GST, and you get the exact price before I start.</p>
          </div>
          <div className="cell">
            <h3 className="title">You’re larger, or regulated</h3>
            <p>I do a paid discovery on one named system, for a fixed price and a fixed length of time. You get a written finding that you can show to somebody else.</p>
          </div>
          <a className="cell" href="/start/">
            <h3 className="title">You’re not sure what to ask for</h3>
            <p>Answer three questions about what you see day to day, and I’ll tell you what I’d do about it.</p>
          </a>
        </div>
      </Band>

    </Page>
  );
}
