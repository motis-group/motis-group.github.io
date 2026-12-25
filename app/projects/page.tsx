import Moved from '@root/site/Moved';

export const metadata = { title: 'Work | Stygian Consulting' };

export default function Redirect() {
  return <Moved to="/work/" name="Work" />;
}
