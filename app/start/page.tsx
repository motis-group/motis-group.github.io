import Quiz from '@root/site/Quiz';
import { Band, Page, PageHead } from '@root/site/ui';

export const metadata = { title: 'Three questions to find your problem | Stygian Consulting' };

export default function Start() {
  return (
    <Page active="Contact">
      <PageHead heading="Three questions." lede="They’re about what you see day to day. You don’t need to know what’s causing it, because that’s my job." />
      <Band>
        <Quiz />
      </Band>
    </Page>
  );
}
