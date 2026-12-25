import { Band, Close, Page } from '@root/site/ui';

export const metadata = {
  title: 'Electricity distribution | Stygian Consulting',
  description: 'Operational data for electricity networks, verified from SCADA historian to regulatory submission. This is where I am concentrating, and I have no delivered engagement in it yet.',
};

export default function ElectricityDistribution() {
  return (
    <Page>
      <section className="band head">
        <div className="wrap">
          <h1 className="headline">Electricity distribution is where I’m concentrating.</h1>
          <div className="prose">
            <p>The assets outlive the systems that describe them, often by decades. The engineer who knows which feeder trips in summer knows it because he was there in summer, and none of that reached the asset register. When a regulator asks a network to justify its spend, the register is what it has to answer with.</p>
            <p>The work the method is built for: operational data verified from SCADA historian to regulatory submission, availability the historian will back, and capital justification the regulator will fund.</p>
            <p className="dim">I have no delivered engagement in electricity distribution yet. The delivered work is in <a href="/industries/">four other sectors</a>.</p>
          </div>
        </div>
      </section>

      <Close heading="Do you run a network?" />
    </Page>
  );
}
