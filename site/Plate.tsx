import fs from 'node:fs';
import path from 'node:path';

const FORMATS = ['avif', 'webp', 'jpg', 'jpeg', 'png'];

const CREDITS: Record<string, string> = {
  hero: 'Tax Collectors, Marinus van Reymerswaele, 16th century',
  capabilities: 'The Astronomer, Johannes Vermeer, 1668',
  industries: 'The Iron Rolling Mill, Adolph Menzel, 1875',
  studio: 'The Geographer, Johannes Vermeer, 1669',
  contact: 'The Blind Leading the Blind, Pieter Bruegel the Elder, 1568',
  'work-compute-attribution': 'The Iron Rolling Mill, Adolph Menzel, 1875',
  'work-regulatory-test-suite': 'Tax Collectors, Marinus van Reymerswaele, 16th century',
  'work-downstream-tests': 'The Card Sharp with the Ace of Diamonds, Georges de La Tour, about 1635',
  'work-fixture-builds': 'An Iron Forge, Joseph Wright of Derby, 1772',
  'work-quote-to-order': 'The Moneylender and his Wife, Quentin Massys, 1514',
  'work-store-data-model': 'The Tower of Babel, Pieter Bruegel the Elder, 1563',
  'work-refund-feed': 'Bacchus, Caravaggio, about 1598',
  'work-grade-rollup': 'The Moneylender and his Wife, Quentin Massys, 1514',
  'work-shift-invoicing': 'The Accolade, Edmund Blair Leighton, 1901',
  'work-compliance-history': 'The Astronomer, Johannes Vermeer, 1668',
  'work-live-proof-of-concept': 'The Meeting on the Turret Stairs, Frederic William Burton, 1864',
};

export function plate(name: string): string | null {
  const dir = path.join(process.cwd(), 'public', 'images');
  const ext = FORMATS.find((e) => fs.existsSync(path.join(dir, `${name}.${e}`)));
  return ext ? `/images/${name}.${ext}` : null;
}

export default function Plate({ name, eager }: { name: string; eager?: boolean }) {
  const src = plate(name);
  if (!src) return null;
  return (
    <figure className={`plate ${name}`}>
      <img src={src} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
      <figcaption>{CREDITS[name]}</figcaption>
    </figure>
  );
}
