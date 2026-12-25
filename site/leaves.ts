export interface Leaf {
  trigger: string;
  sub: string;
  title: string;
  kicker: string;
  headline: string;
  paragraphs: string[];
}

export const LEAVES: Leaf[] = [
  {
    "trigger": "agent",
    "sub": "exposed",
    "title": "An agent is answering customers or a regulator",
    "kicker": "An agent is answering now",
    "headline": "An AI agent is answering questions about your numbers, and some of the answers go to people outside the business.",
    "paragraphs": [
      "The agent’s queries run without errors, so nothing looks wrong. But it doesn’t know which of five similar tables is the real one, or what you leave out of a figure and why, or that two of your teams use the same word for different things. So some of its answers are wrong, and they look the same as the right ones.",
      "If a dashboard is wrong, it’s wrong the same way every day until somebody notices. An agent writes a new query for each question, so even a careful person might only see a given mistake once.",
      "Sooner or later a customer or a regulator will ask how you know the answer is right. You need a set of questions that you already know the answers to, taken from figures that somebody has signed. You run them every time something changes, and then you can show how many the agent got right.",
      "I’d start with the numbers that go outside. Each one needs a single definition, written where the agent can read it, and an owner, and a signed figure to test against. The rest can wait.",
      "Give me read-only access for twenty minutes and I can usually tell you what’s going on. If you’ve already got a deadline, tell me and I’ll work to it. If your company has a process for giving people access, I’ll follow it. I’ve done that before."
    ]
  },
  {
    "trigger": "agent",
    "sub": "quiet",
    "title": "An agent is answering, and nobody has tested it",
    "kicker": "An agent is answering now",
    "headline": "An AI agent is answering questions about your numbers, and nobody can say how often it’s right.",
    "paragraphs": [
      "People like it because they don’t have to wait for the data team any more. They get an answer in a minute, and they can ask the next question while they’re still thinking about it. You’d want to keep that.",
      "But nobody has tested it against answers that you already know. Each person decides for themselves whether a number looks right, and the people who are furthest from the data have the least chance of telling.",
      "It’s a small fix. Pick the handful of numbers that you run the business on. For each one, write the definition where the agent can read it, including how it adds up across days and sites, and find one figure for a closed month that its owner has signed. Then test the agent on those every time something changes.",
      "You can start this afternoon without me. Take the number that people argue about most, ask the agent for last month’s figure in three different ways, and compare what it says with the report that finance signed.",
      "Give me read-only access for twenty minutes and I can usually tell you what’s going on. There’s no rush on this one. I’ll tell you what I found whether or not there’s a job in it."
    ]
  },
  {
    "trigger": "costs",
    "sub": "exposed",
    "title": "The bill keeps growing, and somebody is asking about it",
    "kicker": "The bills keep growing",
    "headline": "The bill keeps growing, and now somebody is asking about it.",
    "paragraphs": [
      "The invoice got big enough for somebody in finance to notice. Now they want to know what you’re paying for, and “the platform needs it” won’t be enough of an answer.",
      "The platform usually has the answer in its own history. You can see what each job costs, which reports people still open, and which ones rebuild every hour even though nobody has looked at them since March.",
      "I put that together quickly, for a fixed price. You get what each job costs, what you can delete today and what needs fixing. You also get a check that warns you if the bill starts to creep up again.",
      "Give me read-only access to the query history for twenty minutes, and I can usually tell you where the money is going and what it costs you each month. I’ll tell you what I found whether or not there’s a job in it."
    ]
  },
  {
    "trigger": "costs",
    "sub": "quiet",
    "title": "The bill keeps growing, and only you are watching it",
    "kicker": "The bills keep growing",
    "headline": "The bill keeps growing, and nobody can say why.",
    "paragraphs": [
      "The bill for a data platform rarely jumps. Somebody copies a query into a dashboard and sets it to refresh every hour, the data underneath it doubles, and eighteen months later somebody asks about it in a budget meeting.",
      "Nobody owns it, either. The engineers who wrote the queries are working on something else now, and finance only sees the total.",
      "You can find out, though. The platform keeps a history of every query. It shows what each job costs, which ones nobody uses, and which ones read a whole table to find a few rows. Most of the money usually goes on a handful of them.",
      "Fixing it once is easy, but it comes back. So I also leave you with a check that flags an expensive query early, while it’s still only one query.",
      "Give me read-only access to the query history for twenty minutes, and I can usually tell you where the money is going and what it costs you each month. I’ll tell you what I found whether or not there’s a job in it."
    ]
  },
  {
    "trigger": "it-broke",
    "sub": "caught",
    "title": "You caught it before anyone else did",
    "kicker": "You got caught out",
    "headline": "Something went wrong and you found it yourselves.",
    "paragraphs": [
      "A number was wrong, or two systems disagreed, and somebody spotted it before it got to a customer.",
      "They spotted it because they were paying attention that day. Next time they might be on leave, or looking at something else.",
      "It’s cheap to fix now, but it can be hard to get anyone to agree to it, because nothing visibly broke. It helps that you already know where the problem is.",
      "Give me read-only access for twenty minutes and I can usually tell you what’s going on. There’s no rush on this one. I’ll tell you what I found whether or not there’s a job in it."
    ]
  },
  {
    "trigger": "it-broke",
    "sub": "outside",
    "title": "Someone outside found it first",
    "kicker": "You got caught out",
    "headline": "A customer or a regulator found it before you did.",
    "paragraphs": [
      "The wrong number is bad enough. Then they ask how you’ll stop it happening again, and you have nothing to show them, because the only check was somebody looking at it.",
      "Find out how long it had been wrong before anybody saw it. If it broke that day and the cause was obvious, it’s a technical fault, your own people can fix it and you don’t need me.",
      "If it had been wrong for months, or if something like it has happened before, then the way the work gets done has probably changed and the system hasn’t kept up. It will keep happening until somebody sits down and compares the two.",
      "A regulator will want to see something. You’d need to show them the check, what it looks at and what happens when it fails.",
      "Give me read-only access for twenty minutes and I can usually tell you what’s going on. If you’ve already got a deadline, tell me and I’ll work to it. If your company has a process for giving people access, I’ll follow it. I’ve done that before."
    ]
  },
  {
    "trigger": "its-you",
    "sub": "exposed",
    "title": "You are the check, and customers see what you miss",
    "kicker": "It is slowing you down",
    "headline": "You’re the last check, and anything you miss goes to a customer or a regulator.",
    "paragraphs": [
      "In a lot of businesses one person catches the mistakes before they go out. Nobody gave them the job. They ended up with it, and in your business that person is you.",
      "You’ve tried handing it over and it half worked. The person you gave it to didn’t know that one supplier always invoices late, or that one figure looks wrong every March and is fine. You only know because you were there.",
      "So if you’re sick for a week, something wrong could go out.",
      "I’d write down what you know and turn it into checks that send an alert when a number is wrong. I’d start with whatever goes to customers or the regulator.",
      "Give me read-only access for twenty minutes and I can usually tell you what’s going on. If you’ve already got a deadline, tell me and I’ll work to it. If your company has a process for giving people access, I’ll follow it. I’ve done that before."
    ]
  },
  {
    "trigger": "its-you",
    "sub": "quiet",
    "title": "You are the check, and there’s only one of you",
    "kicker": "It is slowing you down",
    "headline": "You’re the last check, and it’s costing you time rather than customers.",
    "paragraphs": [
      "Everything goes past you before it goes out. You’ve tried handing it over and it half worked, because the other person didn’t know that one supplier always invoices late, or that one figure looks odd every March and is fine. You only know because you were there.",
      "Customers don’t see any of this, so there’s never a good reason to deal with it now. But you can’t hand the job on, so the business can’t take on more work than you’ve got hours for.",
      "You may have gone looking for somebody more careful. That won’t help if the rules were never written down, because they’d have to guess at them.",
      "I’d write them down with you, and then turn them into checks that run without either of us.",
      "Give me read-only access for twenty minutes and I can usually tell you what’s going on. There’s no rush on this one. I’ll tell you what I found whether or not there’s a job in it."
    ]
  },
  {
    "trigger": "not-sure",
    "sub": "exposed",
    "title": "You’re only looking, but someone outside would notice",
    "kicker": "Just having a look",
    "headline": "You’re just having a look, but a customer or a regulator would find out if the numbers were wrong.",
    "paragraphs": [
      "If somebody outside would notice, then a mistake would cost you something, and it’s worth working out roughly how much. You may not have had one yet.",
      "Nothing is making you do it now, so it stays on the list. In the end something turns up with a date on it, like an acquisition, an audit, a renewal, or a contract that asks for numbers you can’t produce.",
      "It’s cheaper to do it before then. You can take your time, and you don’t have to explain yourself to anybody while you’re fixing it.",
      "Give me read-only access for twenty minutes and I can usually tell you what’s going on. If you’ve already got a deadline, tell me and I’ll work to it. If your company has a process for giving people access, I’ll follow it. I’ve done that before."
    ]
  },
  {
    "trigger": "not-sure",
    "sub": "quiet",
    "title": "You don’t trust the numbers",
    "kicker": "Just having a look",
    "headline": "You don’t quite believe your own reporting.",
    "paragraphs": [
      "Two reports disagree by a bit. Somebody sorts it out quietly before the meeting, and nobody is sure which one was right. It’s been like that for so long that it feels normal.",
      "You said nobody outside would notice, so I don’t think you should pay me for this yet. You probably have more urgent things to do first.",
      "You can do the first part yourself, though. This is how I look at a system that I’ve never seen before. It takes about twenty minutes.",
      "Start with whatever claims to be the complete list, like the register, the master sheet or the report with “all” in its name.",
      "Take two systems that describe the same thing and count how many places they disagree.",
      "Look for names with new, v2, final, current or copy in them. If something has two of those, check whether anybody owns it.",
      "Find the field that’s meant to classify every record, and count how many are blank.",
      "Find the spreadsheet that somebody keeps on the side. It usually shows you what the system is missing.",
      "For each of those, ask who would notice if it was wrong for a week.",
      "Call me if the person who knows all the rules hands in their notice, or a customer or an auditor finds a mistake before you do, or a contract asks for numbers that you can’t produce."
    ]
  },
  {
    "trigger": "someone-left",
    "sub": "exposed",
    "title": "They’ve gone, and customers see the mistakes",
    "kicker": "Someone is leaving",
    "headline": "The person who knew how it all worked has gone, and now customers or a regulator are seeing the mistakes.",
    "paragraphs": [
      "The systems still work and the data is still there. But nobody wrote down the exceptions that they knew about.",
      "Whoever has the job now is working those rules out as they go. They get most of them right. The ones they get wrong turn up later, when a customer or a regulator finds them.",
      "So I’d put checks on whatever goes outside first, and tidy up the rest afterwards.",
      "If the person is still working out their notice, tell me now. It’s much easier to write the rules down while you can still ask them.",
      "Give me read-only access for twenty minutes and I can usually tell you what’s going on. If you’ve already got a deadline, tell me and I’ll work to it. If your company has a process for giving people access, I’ll follow it. I’ve done that before."
    ]
  },
  {
    "trigger": "someone-left",
    "sub": "quiet",
    "title": "They’ve gone, and it’s costing you time",
    "kicker": "Someone is leaving",
    "headline": "The person who knew how it all worked has gone, and so far it’s only cost you time.",
    "paragraphs": [
      "The systems still work and the data is still there. But nobody wrote down the exceptions that they knew about.",
      "Whoever has the job now works those rules out again each time. They get most of them right, and as far as you know a customer hasn’t seen the others yet.",
      "There’s no deadline, so it’s easy to put off. If you leave it, a customer or an auditor will probably end up setting the deadline for you.",
      "If the person is still working out their notice, tell me now. It’s much easier to write the rules down while you can still ask them.",
      "Give me read-only access for twenty minutes and I can usually tell you what’s going on. There’s no rush on this one. I’ll tell you what I found whether or not there’s a job in it."
    ]
  }
];
