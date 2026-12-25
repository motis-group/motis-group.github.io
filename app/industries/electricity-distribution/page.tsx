import { Band, Close, Page } from '@root/site/ui';

export const metadata = {
  title: 'Electricity distribution | Stygian Consulting',
  description: 'I want to work on operational data for electricity networks, from the SCADA historian to the regulatory submission. I haven’t delivered a job in it yet.',
};

export default function ElectricityDistribution() {
  return (
    <Page>
      <section className="band head">
        <div className="wrap">
          <h1 className="headline">Electricity distribution is where I’m concentrating.</h1>
          <div className="prose">
            <p>The assets often last decades longer than the systems that describe them. An engineer knows which feeder trips in summer because they were there in summer, and nobody ever put that in the asset register. Then a regulator asks the network to justify its spending, and the register is what it has to answer with.</p>
            <p>I want to check that data the whole way from the SCADA historian to the regulatory submission, so that the availability figures match what the historian recorded and the regulator can see why the money is needed.</p>
            <p className="dim">I haven’t delivered a job in electricity distribution yet. The jobs I have delivered are in <a href="/industries/">other sectors</a>.</p>
          </div>
        </div>
      </section>

      <Close heading="Do you run a network?" />
    </Page>
  );
}
