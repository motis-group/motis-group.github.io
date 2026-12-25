import { Band, Close, Page, PageHead } from '@root/site/ui';
import { CASES, SECTORS } from '@root/site/work';

export const metadata = {
  title: 'Industries | Stygian Consulting',
  description: 'The manufacturing, retail, automotive and mining work I’ve done, and the problems that keep coming up in each.',
};

const PROBLEM: Record<(typeof SECTORS)[number], string[]> = {
  Mining: [
    'A mine runs to a plan, and every morning somebody has to explain the gap between the plan and what happened. Sites that were bought at different times record things on different systems, so the same metric name can mean two or three different things.',
    'I work on getting the right number to them in the morning, and on testing that a change in one system doesn’t make a report wrong.',
  ],
  Automotive: [
    'A distributor reports to a regulator, to the manufacturer and to its own finance team, all from the same sales and vehicle data. When a new standard or a new ERP comes in, all three sets of numbers can change at once.',
    'I turn the checks that people do by hand into tests. When the reporting platform is running slow, I read its history before anybody buys a bigger one.',
  ],
  Retail: [
    'Lots of people enter product, price and stock data over the years, and each of them does it a bit differently. The team that has to use it ends up waiting for whoever has the access, or whoever remembers.',
    'For one retailer I put every product on the same template, with a weekly check for the ones that no longer fit. For another I set up tests that anyone on the team can run, and automated a refund job that somebody was doing by hand.',
  ],
  Manufacturing: [
    'If you make things to order, every job has a different price, and the estimator knows the pricing rules. Then somebody types the quote again as an order, and again as an invoice.',
    'I put the pricing rules into software, so that you enter a job once and it goes from the first drawing to the order.',
  ],
};

export default function Industries() {
  return (
    <Page active="Industries">
      <PageHead picture="industries" heading="Who I work with." lede="I trained as a mechanical engineer before I got into data. I work with businesses that make and move physical things, from a made-to-order workshop to a national distributor. I only list a sector here once I’ve done a job in it." />

      <Band label="Sectors with delivered work">
        <div className="rows">
          {SECTORS.map((sector) => (
            <div key={sector} id={sector.toLowerCase()} className="row">
              <h2 className="title">{sector}</h2>
              <div className="stack">
                <div className="prose">
                  {PROBLEM[sector].map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <ul className="bullets">
                  {CASES.filter((c) => c.sector === sector).map((c) => (
                    <li key={c.slug}>
                      <a href={`/work/${c.slug}/`}>{c.title}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Band>

      <Band label="Other sectors">
        <div className="prose">
          <p>The same problems turn up in trades, wholesale, construction, logistics, agriculture and financial operations. If that’s you, tell me how your system runs, and I’ll say so if it’s outside what I’ve done before.</p>
          <p>I’ve also done some work that has nothing to do with making or moving things:</p>
          <ul className="bullets">
            {CASES.filter((c) => !SECTORS.some((s) => s === c.sector)).map((c) => (
              <li key={c.slug}>
                {c.sector}: <a href={`/work/${c.slug}/`}>{c.title}</a>
              </li>
            ))}
          </ul>
          <p>
            <a href="/industries/electricity-distribution/">Electricity distribution</a> has its own page.
          </p>
        </div>
      </Band>

      <Close heading="Is your operation on this page?" />
    </Page>
  );
}
