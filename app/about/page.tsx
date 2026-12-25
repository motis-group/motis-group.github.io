import Moved from '@root/site/Moved';

export const metadata = { title: 'Studio | Stygian Consulting' };

export default function Redirect() {
  return <Moved to="/studio/" name="Studio" />;
}
