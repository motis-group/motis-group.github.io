import fs from 'node:fs';
import path from 'node:path';

const FORMATS = ['avif', 'webp', 'jpg', 'jpeg', 'png'];

const CREDITS: Record<string, string> = {
  hero: 'Tax Collectors, Marinus van Reymerswaele, 16th century',
  capabilities: 'The Geographer, Johannes Vermeer, 1669',
  industries: 'The Iron Rolling Mill, Adolph Menzel, 1875',
  studio: 'The Geographer, Johannes Vermeer, 1669',
  contact: 'A Lady Writing, Johannes Vermeer, about 1665',
  'work-compute-attribution': 'Barge Haulers on the Volga, Ilya Repin, 1873',
  'work-regulatory-test-suite': 'Tax Collectors, Marinus van Reymerswaele, 16th century',
  'work-downstream-tests': 'The Card Sharp with the Ace of Diamonds, Georges de La Tour, about 1635',
  'work-fixture-builds': 'An Iron Forge, Joseph Wright of Derby, 1772',
  'work-quote-to-order': 'The Moneylender and his Wife, Quentin Massys, 1514',
  'work-store-data-model': 'The Tower of Babel, Pieter Bruegel the Elder, 1563',
  'work-refund-feed': 'The Parable of the Rich Fool, Rembrandt, 1627',
  'work-grade-rollup': 'The Moneylender and his Wife, Quentin Massys, 1514',
  'work-shift-invoicing': 'The Helping Hand, Émile Renouf, 1881',
  'work-compliance-history': 'The Bookworm, Carl Spitzweg, about 1850',
  'work-live-proof-of-concept': 'The Floor Scrapers, Gustave Caillebotte, 1875',
};

export function plate(name: string): string | null {
  const dir = path.join(process.cwd(), 'public', 'images');
  const ext = FORMATS.find((e) => fs.existsSync(path.join(dir, `${name}.${e}`)));
  return ext ? `/images/${name}.${ext}` : null;
}

export default function Plate({ name, eager, card }: { name: string; eager?: boolean; card?: boolean }) {
  const src = plate(name);
  if (!src) return null;
  return (
    <figure className={`plate ${name}`}>
      <img src={card ? src.replace('/images/', '/images/cards/') : src} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
      <figcaption>{CREDITS[name]}</figcaption>
    </figure>
  );
}
