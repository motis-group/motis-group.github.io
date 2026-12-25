'use client';

import * as React from 'react';

function personalise(search: string, problem?: string): React.ReactNode[] {
  const p = new URLSearchParams(search);
  const lines: React.ReactNode[] = [];
  if (p.get('notices') === 'auditor') {
    lines.push('You said an auditor or a regulator would notice first, so I’d start with whatever you have to show them.');
  } else if (p.get('notices') === 'customer') {
    lines.push('You said a customer would notice first, so I’d start with whatever your customers see.');
  }
  if (p.get('catches') === 'nobody') {
    lines.push('You said nobody catches the mistakes. Before I built anything, I’d have to find out what’s already wrong.');
  } else if (p.get('catches') === 'me' && problem !== 'person') {
    lines.push(
      <>
        You said that you’re the one who catches the mistakes. <a href="/start/its-you/quiet/">That’s a problem of its own</a>, and I’d fix it first.
      </>
    );
  }
  return lines;
}

export default function LeafProse({ problem, paragraphs }: { problem?: string; paragraphs: string[] }) {
  const [lines, setLines] = React.useState<React.ReactNode[]>([]);

  React.useEffect(() => {
    setLines(personalise(window.location.search, problem));
  }, [problem]);

  return (
    <div className="prose">
      {[...paragraphs, ...lines].map((t, i) => (
        <p key={i}>{t}</p>
      ))}
    </div>
  );
}
