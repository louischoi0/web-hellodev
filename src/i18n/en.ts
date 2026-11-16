import type { ko } from './ko';

// English copy. Must fill every key of the Korean dictionary.
export const en: typeof ko = {
  htmlLang: 'en',
  ogLocale: 'en_US',
  label: 'English',
  site: {
    name: 'Helloworld',
    description:
      'Helloworld fixes database problems in transactional systems that handle numbers that cannot be wrong: balances, inventory, orders and bookings.',
    representative: 'Ukjin Choi',
    address: '409 Surihol-ro, Paju-si, Gyeonggi-do, Republic of Korea',
  },
  footer: {
    representative: 'Representative',
    registration: 'Business registration no.',
  },
  home: {
    hero: {
      title: "We fix the databases behind numbers that can't be wrong.",
      lead: 'Balances, inventory, orders, bookings. When a transactional system returns the wrong number or slows down under load, a forward deployed engineer (FDE) joins your team and fixes the cause in the schema, the queries and the transactions.',
      points: [
        {
          strong: 'One database specialist owns the work from diagnosis to fix.',
          body: 'Root-cause analysis, design changes, implementation and deployment stay with one person, so nothing is lost or delayed in handoffs.',
        },
        {
          strong: 'The first two weeks are free.',
          body: 'We look into the problem together on your real system, and you decide whether to continue.',
        },
        {
          strong: 'Contracts are per project.',
          body: 'You contract only the scope you need, and the contract ends when the project does.',
        },
      ],
      primary: 'View portfolio',
      secondary: 'Start a project',
    },
    fit: {
      eyebrow: "Who it's for",
      title: 'If you see these symptoms, now is the time',
      note: 'This way of working is built for projects that the person holding the budget and the decision needs to judge first-hand.',
      items: [
        {
          situation: "The numbers don't add up",
          pain: 'You sell more than you have in stock, or balances drift from the ledger, and people reconcile and correct the data by hand.',
          answer: 'We trace the transaction path where the drift starts and move the rule out of application code into database constraints and transaction boundaries.',
        },
        {
          situation: 'It slows down and stalls when traffic peaks',
          pain: 'Everything is fine on a normal day, then deadlocks and lock waits push tail latency up the moment users arrive all at once.',
          answer: 'We analyze lock contention and execution plans under the real workload and review the before-and-after numbers with you.',
        },
        {
          situation: 'The tables are too big to touch',
          pain: 'Queries got slower as the ledger and order tables grew, and even a single index change keeps being postponed for fear of an outage.',
          answer: 'We redesign indexes, queries, partitioning and archiving, and apply the changes in an order that limits the impact on the running service.',
        },
        {
          situation: 'A migration or upgrade keeps being postponed',
          pain: 'You know the database needs a version upgrade or a move, but the people who knew its structure have left, so nobody starts.',
          answer: 'We design the data conversion and verification steps and confirm that the data matches before and after the move.',
        },
      ],
      cta: 'If even one of these applies, check it first with two free weeks of working together.',
      ctaButton: 'Ask about the free two weeks',
    },
    scope: {
      eyebrow: 'Scope',
      title: "Four numbers that can't be wrong",
      note: 'The industries differ, but the problem has the same shape: when many requests change the same number at once, the result has to be right every time.',
      items: [
        { name: 'Balances', where: 'Payments, wallets, exchanges', body: 'No double payouts, and no balance that disagrees with the ledger.' },
        { name: 'Inventory', where: 'Commerce, logistics', body: 'No selling more than you hold.' },
        { name: 'Orders', where: 'Marketplaces, supply chains', body: 'No duplicated or lost orders.' },
        { name: 'Bookings', where: 'Seats, schedules, resources', body: 'No slot booked twice.' },
      ],
    },
    why: {
      eyebrow: 'WHY',
      title: 'Why Helloworld can fix it',
      lead: 'Because the engineer has spent more than ten years on financial transactions, large production databases and distributed systems, and is building an OLTP database engine from scratch.',
      items: [
        {
          area: 'Database engine',
          body: 'We design and build KDBS, an OLTP engine with MVCC, a write-ahead log and B+ trees. We know how constraints and durability are enforced inside the engine.',
        },
        {
          area: 'Trading systems',
          body: 'We designed the matching system and the balance and transaction services of a cryptocurrency exchange, with redundancy that meets the legal requirements for financial trading systems.',
        },
        {
          area: 'Large production databases',
          body: 'We handled index design, query tuning, and data conversion and consolidation for a production database of more than 10 TB.',
        },
        {
          area: 'Distributed systems',
          body: 'We built a workflow execution engine and a cache layer between microservices that reduced network latency and API polling overhead.',
        },
        {
          area: 'AI tools',
          body: 'We use AI tools with expert knowledge across the whole development process, covering a wider scope at verified quality in the same time.',
        },
      ],
      close: ['Experience makes the judgment, and AI provides the speed.', 'That is how one person can own the work from diagnosis to production.'],
    },
    about: { eyebrow: 'About', title: 'From diagnosis to production' },
    contact: {
      eyebrow: 'Contact',
      title: 'Tell us about the database problem you need solved.',
      lead: 'Leave your company size, your role, your message and an email address for the reply. We answer at that address, usually within one business day.',
    },
    projects: { eyebrow: 'Projects', title: 'Portfolio', more: 'View the full portfolio' },
  },
  guide: {
    steps: [
      { title: 'Two free weeks', body: 'An FDE joins your team and works on real tasks with you. There is no cost.' },
      { title: 'Agree on scope and milestones', body: 'We split the project into milestones and set the deliverable and the price for each one.' },
      { title: 'Sign the contract, 7% deposit', body: 'We contract per project. The deposit is 7% of the total.' },
      { title: 'Pay per milestone', body: 'The rest is paid in parts, as each milestone is completed.' },
    ],
    terms: [
      { head: 'A minimal 7% deposit', body: 'To lower the cost of getting started, the deposit is only 7% of the total.' },
      { head: 'Payment per milestone', body: "You pay the next amount after reviewing the deliverable. You never pay in advance for work you haven't seen." },
      { head: 'Cancel without penalty', body: 'You can end the contract at the end of any milestone, with no penalty.' },
    ],
  },
  about: {
    title: 'About',
    lead: 'We are a small team, and we stay accountable for the latency and failure rate of the services we take on.',
    primary: 'Start a project',
    secondary: 'View portfolio',
  },
  projects: {
    title: 'Projects',
    description: 'Projects delivered by Helloworld, with the actual results recorded against the targets set at the start.',
    heading: 'Portfolio',
    note: 'Every project records the targets set before it started alongside the actual results.',
    caseStudy: 'Case study',
    readMore: 'Read the case study',
    back: 'Portfolio',
  },
  form: {
    size: 'Company size',
    sizePlaceholder: 'Select one',
    sizes: {
      '1-10': '1–10 people',
      '11-50': '11–50 people',
      '51-200': '51–200 people',
      '201-1000': '201–1,000 people',
      '1000+': 'More than 1,000 people',
    },
    role: 'Role',
    rolePlaceholder: 'e.g. CEO, CTO, Head of Engineering',
    message: 'Message',
    messagePlaceholder: 'Describe the symptoms you see or the problem you want solved.',
    email: 'Email',
    emailPlaceholder: 'Where we should send the reply',
    submit: 'Send inquiry',
    sending: 'Sending.',
    sent: 'Received. We will reply to the address you entered, usually within one business day.',
    errors: {
      failed: 'The inquiry could not be sent. Please try again in a moment.',
      too_long: 'The message is too long.',
      rate_limited: 'Please try again in a moment.',
      size: 'Please select your company size.',
      role: 'Please enter your role.',
      message: 'Please enter your message.',
      email: 'Please check the email address.',
    },
  },
};
