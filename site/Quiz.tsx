'use client';

import * as React from 'react';

import { SYMPTOMS } from '@root/site/leaves';

const QUESTIONS: { q: string; text: string; options: [string, string][] }[] = [
  {
    q: 'q1',
    text: 'When there’s a mistake, who usually catches it?',
    options: [
      ['person', 'One person in particular'],
      ['system', 'The software'],
      ['nobody', 'Nobody'],
      ['me', 'Me'],
    ],
  },
  {
    q: 'q2',
    text: 'What’s been happening?',
    options: SYMPTOMS.map(({ trigger, option }) => [trigger, option]),
  },
  {
    q: 'q3',
    text: 'If something was wrong for a week, who would notice first?',
    options: [
      ['customer', 'A customer'],
      ['auditor', 'An auditor or a regulator'],
      ['us', 'One of us'],
      ['nobody', 'Nobody'],
    ],
  },
];

function destination(picked: Record<string, string>): string | null {
  if (!picked.q1 || !picked.q2 || !picked.q3) return null;
  const params = new URLSearchParams();
  params.set('catches', picked.q1);
  params.set('notices', picked.q3);
  const outside = picked.q3 === 'customer' || picked.q3 === 'auditor';
  const { trigger, seen, unseen } = SYMPTOMS.find((s) => s.trigger === picked.q2)!;
  return `/start/${trigger}/${(outside ? seen : unseen).sub}/?${params}`;
}

export default function Quiz() {
  const [picked, setPicked] = React.useState<Record<string, string>>({});
  const href = destination(picked);

  return (
    <form className="quiz" onSubmit={(e) => e.preventDefault()}>
      {QUESTIONS.map(({ q, text, options }) => (
        <fieldset key={q}>
          <legend>
            <span className="title">{text}</span>
          </legend>
          {options.map(([v, label]) => (
            <label key={v} className="opt">
              <input type="radio" name={q} value={v} checked={picked[q] === v} onChange={() => setPicked((prev) => ({ ...prev, [q]: v }))} />
              {label}
            </label>
          ))}
        </fieldset>
      ))}
      <div className="actions">
        {href ? (
          <a className="btn" href={href}>
            Continue
          </a>
        ) : (
          <span className="btn" aria-disabled="true">
            Answer all three to continue
          </span>
        )}
      </div>
    </form>
  );
}
