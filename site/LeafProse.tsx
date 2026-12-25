'use client';

import * as React from 'react';


function personalise(search: string, trigger: string): React.ReactNode[] {
  const p = new URLSearchParams(search);
  const lines: React.ReactNode[] = [];
  if (p.get('notices') === 'auditor') {
    lines.push('You said an auditor or a regulator would find out. So I’d start with whatever you need to show them, and leave the rest until after that.');
  } else if (p.get('notices') === 'customer' && trigger !== 'it-broke') {
    lines.push('You said a customer would find out first. Work out what that would cost you before you decide whether this is worth fixing.');
  }
  if (p.get('catches') === 'nobody') {
    lines.push('You said nobody catches it. So before I built a check, I’d have to find out what’s already wrong.');
  } else if (p.get('catches') === 'me' && trigger !== 'its-you') {
    lines.push(
      <>
        You said you catch it yourself. <a href="/start/its-you/">There’s a page for that</a>, and it’s probably the one you want.
      </>
    );
  }
  return lines;
}

export default function LeafProse({ trigger, paragraphs }: { trigger: string; paragraphs: string[] }) {
  const [lines, setLines] = React.useState<React.ReactNode[]>([]);

  React.useEffect(() => {
    setLines(personalise(window.location.search, trigger));
  }, [trigger]);

  const anchor = paragraphs.findIndex((t) => t.includes('read-only access'));
  const at = anchor === -1 ? paragraphs.length : anchor;
  const all = [...paragraphs.slice(0, at), ...lines, ...paragraphs.slice(at)];

  return (
    <div id="prose" className="prose">
      {all.map((t, i) => (
        <p key={i}>{t}</p>
      ))}
    </div>
  );
}
