'use client';

import * as React from 'react';

function personalise(search: string, problem?: string): React.ReactNode[] {
  const p = new URLSearchParams(search);
  const catches = p.get('catches');
  const notices = p.get('notices');
  if (catches === 'nobody' && notices === 'nobody') {
    return ['You said that nobody catches the mistakes, and that nobody would notice one for a week. Before I built anything, I’d have to find out what’s already wrong, starting with whatever leaves the business.'];
  }
  const lines: React.ReactNode[] = [];
  if (notices === 'auditor') {
    lines.push('You said an auditor or a regulator would notice first, so I’d start with whatever you have to show them.');
  } else if (notices === 'customer') {
    lines.push('You said a customer would notice first, so I’d start with whatever your customers see.');
  } else if (notices === 'nobody') {
    lines.push('You said nobody would notice for a week, so I’d start with whatever leaves the business without anybody checking it.');
  }
  if (catches === 'nobody') {
    lines.push('You said nobody catches the mistakes. Before I built anything, I’d have to find out what’s already wrong.');
  } else if (catches === 'person') {
    lines.push('You said one person usually catches the mistakes. Write down how they spot them, because you lose that check whenever they’re away.');
  } else if (catches === 'system') {
    lines.push('You said the software usually catches the mistakes. It only catches what it was set up to look for, so find out what that is.');
  } else if (catches === 'me' && problem === 'person') {
    lines.push('You said that you’re the one who catches the mistakes, so write down what you look for as well.');
  } else if (catches === 'me') {
    lines.push(
      <>
        You said that you’re the one who catches the mistakes. <a href="/start/its-you/quiet/">That’s a problem of its own</a>, and it’s worth fixing too.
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
