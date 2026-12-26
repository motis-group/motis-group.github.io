export type Sub = 'exposed' | 'outside' | 'quiet' | 'caught';

export interface Problem {
  name: string;
  check: string[];
  fix: string[];
  proof: { slug: string; text: string };
}

export interface Symptom {
  trigger: string;
  option: string;
  problem?: keyof typeof PROBLEMS;
  seen: { sub: Sub; paragraphs: string[] };
  unseen: { sub: Sub; paragraphs: string[] };
  check?: string[];
  fix?: string[];
  proof?: Problem['proof'];
}

export const PROBLEMS = {
  person: {
    name: 'Only one person knows how it’s done.',
    check: [
      'For a week, write down every question that people ask the person who knows. If that person has already left, write down every time somebody has to guess.',
      'Those are the rules that nobody ever wrote down.',
    ],
    fix: [
      'I’d go through that list with you and turn the rules into code, starting with the ones that affect your customers. Then the job gets done the same way, whoever is in that day.',
    ],
    proof: { slug: 'quote-to-order', text: 'At Alfab, every quote used to be worked out on paper by people who knew how. I put the pricing rules into an app, so the costing carries on after they leave.' },
  },
  copies: {
    name: 'You get two answers to the same question.',
    check: [
      'Take two lists that should be the same, such as last month’s orders and last month’s invoices. Count how many don’t match.',
      'Then ask sales and finance what counts as an order, and when. If they tell you different things, sort that out first, because connecting the systems won’t settle it.',
    ],
    fix: [
      'I’d get the people who disagree into one room, and we’d write down what each number means. Then we’d pick one place where each thing gets entered. I’d connect your other systems so that they copy it from there, and you’d get a list of anything that still doesn’t match.',
    ],
    proof: { slug: 'quote-to-order', text: 'At Alfab, somebody used to type each quote again as an order. Now the app makes the order from the quote.' },
  },
  unchecked: {
    name: 'Nobody checks until somebody complains.',
    check: [
      'Take the last mistake and find out how long it had been there before anybody noticed.',
      'If it broke that day and the cause was obvious, your own people can fix it and you don’t need me. If it had been wrong for months, nobody was checking it.',
    ],
    fix: [
      'I’d pick the few numbers that would hurt you most if they were wrong. For each one, I’d build a check that compares it with a figure you already trust, and tells one of your people when the two are different.',
    ],
    proof: { slug: 'downstream-tests', text: 'A mining company was adding quarterly figures to its accounts, and its weekly report was only built for monthly ones. A test caught it, so we updated the report before anything went out wrong.' },
  },
  unowned: {
    name: 'It’s nobody’s job to look after it.',
    check: [
      'List the reports and the software that you pay for. Next to each one, write who looks after it and when somebody last used it.',
      'Start with the ones where you can’t fill in a name.',
    ],
    fix: [
      'I’d go through the usage history and show you what each thing costs. You’d turn off whatever nobody uses, and put one person’s name next to everything you keep. I’d also set up a warning, so that person hears about it when the cost starts to climb.',
    ],
    proof: { slug: 'compute-attribution', text: 'A national car distributor was working out how much more computing power to buy. When I looked, 81% of the extra use came from scheduled jobs running into each other, so they changed the schedules and didn’t have to upgrade.' },
  },
  outgrown: {
    name: 'The business changed and the system didn’t.',
    check: [
      'Ask people to show you the spreadsheets that they keep for themselves. For each one, ask what it does that the main system can’t.',
      'Then ask when that started. It’s often around the time that you added a product, a site or a new way of charging.',
    ],
    fix: [
      'I’d sit with the people who keep those spreadsheets and list what the system is missing. Some of it may only need a setting changed. For the rest, I’d build the missing part, so that nobody has to keep a copy on the side.',
    ],
    proof: { slug: 'regulatory-test-suite', text: 'At a car distributor, one analyst kept a spreadsheet of their own to check a figure that goes to the regulator. I turned the rules in it into tests that the support team can run.' },
  },
} satisfies Record<string, Problem>;

export const SYMPTOMS: Symptom[] = [
  {
    trigger: 'someone-left',
    option: 'Someone has left, or is about to',
    problem: 'person',
    seen: {
      sub: 'exposed',
      paragraphs: [
        'They knew which supplier always invoices late, and which figure looks wrong every March but is fine. Nobody wrote that down, so whoever has the job now is working it out as they go.',
        'They’ll get most of it right. A customer or an auditor could be the one who finds the rest.',
        'If the person hasn’t left yet, sit down with them this week, while you can still ask.',
      ],
    },
    unseen: {
      sub: 'quiet',
      paragraphs: [
        'They knew which supplier always invoices late, and which figure looks wrong every March but is fine. Nobody wrote that down, so whoever has the job now is working it out as they go.',
        'So far that has cost you time, and customers haven’t noticed.',
        'If the person hasn’t left yet, sit down with them this week, while you can still ask.',
      ],
    },
  },
  {
    trigger: 'its-you',
    option: 'Everything has to go past me',
    problem: 'person',
    check: [
      'For a week, write down every question that people ask you, and everything you change before it goes out.',
      'Those are the rules that only you know.',
    ],
    seen: {
      sub: 'exposed',
      paragraphs: [
        'That person is you. You may have tried handing the job over, and it half worked, because nobody else knew which supplier always invoices late, or which figure looks wrong every March but is fine.',
        'If you were sick for a week, a mistake could go straight out to a customer or an auditor.',
      ],
    },
    unseen: {
      sub: 'quiet',
      paragraphs: [
        'That person is you. You may have tried handing the job over, and it half worked, because nobody else knew which supplier always invoices late, or which figure looks wrong every March but is fine.',
        'Customers don’t see any of this, so it’s easy to put off. But the business can only take on as much work as you have time to check.',
      ],
    },
  },
  {
    trigger: 'two-answers',
    option: 'Our numbers don’t match, or we type things in twice',
    problem: 'copies',
    seen: {
      sub: 'exposed',
      paragraphs: [
        'Somebody types an order into one system and then types it again into another. Then somebody changes one and forgets the other.',
        'Or sales and finance both report last month’s orders and get different totals, because sales counts an order when it’s placed and finance counts it when it’s paid. Either way, a customer gets the wrong invoice, or an auditor asks you which figure is right.',
      ],
    },
    unseen: {
      sub: 'quiet',
      paragraphs: [
        'Somebody types an order into one system and then types it again into another. Then somebody changes one and forgets the other.',
        'Or sales and finance both report last month’s orders and get different totals, because sales counts an order when it’s placed and finance counts it when it’s paid. Either way, one of your people has to work out which is right before the meeting, and do it again next month.',
      ],
    },
  },
  {
    trigger: 'it-broke',
    option: 'A mistake got out, or nearly did',
    problem: 'unchecked',
    seen: {
      sub: 'outside',
      paragraphs: [
        'When a customer or an auditor finds a mistake before you do, they ask how you’ll stop it happening again.',
        'That’s hard to answer if the only check is somebody looking it over before it goes out.',
      ],
    },
    unseen: {
      sub: 'caught',
      paragraphs: [
        'One of your own people spotted it this time, because they happened to be looking. Next time they might be on leave.',
        'It’s easy to put off once the mistake has been corrected. But you already know where the problem is, so this is a cheap time to fix it.',
      ],
    },
  },
  {
    trigger: 'agent',
    option: 'We’ve started getting answers from an AI agent',
    problem: 'unchecked',
    seen: {
      sub: 'exposed',
      paragraphs: [
        'People like the agent because they get an answer in a minute. But when it gets one wrong, the answer looks the same as a right one.',
        'It might have used an old table, or not known that sales and finance count an order differently. If that answer goes outside the business, a customer or an auditor could be the one who finds out.',
      ],
    },
    unseen: {
      sub: 'quiet',
      paragraphs: [
        'People like the agent because they get an answer in a minute. But when it gets one wrong, the answer looks the same as a right one.',
        'It might have used an old table, or not known that sales and finance count an order differently. The person who asked usually can’t tell.',
      ],
    },
    check: [
      'Take the number that people argue about most. Ask the agent for last month’s figure in three different ways, and compare the answers with the report that finance signed off.',
      'You can do that this afternoon without me.',
    ],
    fix: [
      'I’d write down what each of your main numbers means, somewhere the agent can read it. Then I’d put together a set of questions that you already know the answers to, and test the agent on them every time something changes. You’d be able to say how many it gets right.',
    ],
    proof: { slug: 'downstream-tests', text: 'I haven’t tested an AI agent for a client yet. I have built this kind of test for reports, and at a mining company one caught a problem before the weekly report went out.' },
  },
  {
    trigger: 'costs',
    option: 'The software bills keep growing',
    problem: 'unowned',
    seen: {
      sub: 'exposed',
      paragraphs: [
        'Somebody builds a report, sets it to refresh every hour and moves on to another job. A year later it’s still running and you’re still paying for it. Finance only sees the total.',
        'If nobody is watching what it costs, check whether anybody is watching the numbers in it, because a customer or an auditor would notice those.',
      ],
    },
    unseen: {
      sub: 'quiet',
      paragraphs: [
        'Somebody builds a report, sets it to refresh every hour and moves on to another job. A year later it’s still running and you’re still paying for it. Finance only sees the total.',
        'You can find out where the money goes, because most of these systems keep a history of what ran and when.',
      ],
    },
  },
  {
    trigger: 'side-spreadsheets',
    option: 'People keep their own spreadsheets on the side',
    problem: 'outgrown',
    seen: {
      sub: 'exposed',
      paragraphs: [
        'The system was set up for the way you used to work. Since then you’ve added products, sites or prices that it has no place for, so people track those in spreadsheets of their own.',
        'Nobody else can see what’s in those spreadsheets. If one of them has a mistake in it, a customer or an auditor could find it before you do.',
      ],
    },
    unseen: {
      sub: 'quiet',
      paragraphs: [
        'The system was set up for the way you used to work. Since then you’ve added products, sites or prices that it has no place for, so people track those in spreadsheets of their own.',
        'It works while those people are around to keep them up to date. But nobody else can see what’s in them, and the main system is missing part of the picture.',
      ],
    },
  },
  {
    trigger: 'not-sure',
    option: 'Nothing yet, I’m just having a look',
    seen: {
      sub: 'exposed',
      paragraphs: [
        'These are the five problems I look for. You can check for all of them without me.',
        'Your own people wouldn’t be the first to notice a mistake, so it’s worth doing before a customer or an auditor finds one.',
      ],
    },
    unseen: {
      sub: 'quiet',
      paragraphs: [
        'These are the five problems I look for. You can check for all of them without me.',
        'If one of your own people would notice a mistake first, I don’t think you should pay me for this yet. Write to me if the person who knows all the rules hands in their notice, or a customer finds a mistake before you do.',
      ],
    },
  },
];

export const LEAVES = SYMPTOMS.flatMap((symptom) => [
  { symptom, trigger: symptom.trigger, ...symptom.seen, ask: 'For a small business, the first look is free. Give me read-only access for twenty minutes and I can usually tell you what’s going on. If you’re larger or regulated, I start with a paid discovery at a fixed price. If you have a deadline, tell me and I’ll work to it. If your company has a process for giving people access, I’ll follow it.' },
  { symptom, trigger: symptom.trigger, ...symptom.unseen, ask: 'For a small business, the first look is free. Give me read-only access for twenty minutes and I can usually tell you what’s going on. If you’re larger or regulated, I start with a paid discovery at a fixed price. There’s no rush. I’ll tell you what I found whether or not there’s a job in it.' },
]);
