import * as React from 'react';

import Plate from '@root/site/Plate';

export const MAIL = 'mailto:hello@motis.group';
export const ENTITY = 'Motis trades as Stygian Consulting, a business name of Tenebrae Holdings Pty Ltd, ABN 44 690 270 645.';

const MENU = [
  { href: '/capabilities/', label: 'Capabilities' },
  { href: '/work/', label: 'Work' },
  { href: '/industries/', label: 'Industries' },
  { href: '/studio/', label: 'Studio' },
  { href: '/contact/', label: 'Contact' },
];

export function Label({ children }: { children: React.ReactNode }) {
  return <p className="label">{children}</p>;
}

export function Go({ href, ghost, children }: { href: string; ghost?: boolean; children: React.ReactNode }) {
  return (
    <a className={ghost ? 'btn ghost' : 'btn'} href={href}>
      {children}
    </a>
  );
}

export function Band({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <section className="band">
      <div className="wrap">
        {label ? <Label>{label}</Label> : null}
        {children}
      </div>
    </section>
  );
}

export function PageHead({ picture, heading, lede }: { picture?: string; heading: React.ReactNode; lede?: React.ReactNode }) {
  return (
    <section className="band head">
      <div className="wrap">
        <h1 className="display">{heading}</h1>
        {picture ? <Plate name={picture} eager /> : null}
        {lede ? <p className="lede">{lede}</p> : null}
      </div>
    </section>
  );
}

export function Close({ heading, children }: { heading: string; children?: React.ReactNode }) {
  return (
    <section className="band close">
      <div className="wrap stack">
        <h2 className="headline">{heading}</h2>
        {children}
        <div className="actions">
          <Go href="/contact/">Start a conversation</Go>
        </div>
      </div>
    </section>
  );
}

export function Page({ active, home, children }: { active?: string; home?: boolean; children: React.ReactNode }) {
  return (
    <>
      <header className="top">
        <div className="wrap">
          <a className="mark" href="/">
            Motis
          </a>
          <nav className="menu" aria-label="Main">
            {MENU.map(({ href, label }) => (
              <a key={href} href={href} aria-current={label === active ? 'page' : undefined}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="foot">
        <div className="wrap">
          <div className="cols">
            <div className="stack">
              <p className="mark">Motis</p>
              <p>Independent systems studio, Melbourne, Australia</p>
            </div>
            <nav className="sys" aria-label="Footer">
              {MENU.map(({ href, label }) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
              {home ? null : <a href="/industries/electricity-distribution/">Electricity distribution</a>}
            </nav>
            <nav className="sys" aria-label="Elsewhere">
              <a href={MAIL}>hello@motis.group</a>
              <a href="https://blog.motis.group">Articles</a>
              <a href="https://github.com/motis-group">GitHub</a>
            </nav>
          </div>
          <p className="fine">{ENTITY}</p>
        </div>
      </footer>
    </>
  );
}
