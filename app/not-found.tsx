import { Band, Go, Page, PageHead } from '@root/site/ui';

export const metadata = { title: 'Page not found | Stygian Consulting' };

export default function NotFound() {
  return (
    <Page>
      <PageHead heading="That page isn’t here." lede="The link may be old, or the address may have a typo in it." />
      <Band>
        <div className="actions">
          <Go href="/">Go to the home page</Go>
          <Go href="/start/" ghost>
            Tell me what’s going wrong
          </Go>
        </div>
      </Band>
    </Page>
  );
}
