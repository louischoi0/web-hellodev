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
    services: {
      eyebrow: 'Services',
      title: 'Support from database development to day-to-day operations',
      note: 'Not a contractor you call only after an outage. The same engineer designs the data for new features, checks and maintains the databases you run, and moves you off a database that costs too much.',
      more: 'More about this service',
    },
    oracle: {
      eyebrow: 'Oracle cost',
      title: 'When Oracle costs more than you can carry',
      lead: 'License and support fees go out every year, yet most of the actual work is orders, payments, bookings and ledgers: transactions that look rows up by key and finish quickly. That part can move to a database that costs far less.',
      items: [
        {
          title: 'Move to PostgreSQL',
          body: 'General workloads move to PostgreSQL. We convert the schema, SQL and PL/SQL, and reconcile row counts and totals before and after the move.',
        },
        {
          title: 'Move core transactions to KDBS',
          body: 'Workloads made mostly of short, keyed transactions can move to KDBS, the OLTP database Helloworld builds.',
        },
        {
          title: 'Move in stages',
          body: 'Nothing moves all at once. One workload at a time is moved, run in parallel and compared before the switch.',
        },
      ],
      primary: 'How the move works',
      secondary: 'About KDBS',
    },
    ecosystem: {
      eyebrow: 'Products & resources',
      title: 'We build it, and we publish it',
      note: 'The engineer who diagnoses your database also builds a database engine, learning material and developer tools.',
      items: [
        { label: 'Product', title: 'KDBS', body: 'An OLTP database for modern software. Little to operate, and the engine enforces the rules.', link: 'Product page' },
        { label: 'Learn', title: 'All About Database', body: 'A learning site where you run Oracle, PostgreSQL, SQL Server and KDBS in the browser to learn internals and tuning.', link: 'About the site' },
        { label: 'Free tools', title: 'Free productivity tools', body: 'An SSH client, a database tool and an API testing tool, in development and to be offered free.', link: 'About the tools' },
      ],
    },
  },
  services: {
    title: 'Services',
    description: 'Helloworld’s database services: development support, operations support, performance tuning and migration off Oracle.',
    eyebrow: 'Services',
    heading: 'Database development and operations support',
    lead: 'A database engineer joins your team to help design and build, and to check and maintain the databases you run. For companies without a DBA, whose database knowledge left with someone, or that need to cut database costs.',
    areas: [
      {
        id: 'development',
        label: '01',
        title: 'Development support',
        body: 'When you build a feature, the data model and transactions are designed right from the start.',
        points: [
          'Schema and data model design, constraints and indexes',
          'Transaction boundaries and concurrency control (locking, isolation levels, retries)',
          'Writing and reviewing SQL, checking the queries an ORM generates',
          'Schema changes and data migration scripts',
          'Load tests and plan checks before release',
        ],
      },
      {
        id: 'operations',
        label: '02',
        title: 'Operations support',
        body: 'Your running databases are checked on a schedule, and problems are fixed before they grow.',
        points: [
          'Sessions, locks and blocking, long transactions, wait events',
          'Top SQL, plan stability and optimizer statistics',
          'Space usage, object sizes and index maintenance',
          'Backup policy and restore rehearsals',
          'Users, privileges and auditing',
          'Replication and instance health',
        ],
      },
      {
        id: 'tuning',
        label: '03',
        title: 'Performance tuning',
        body: 'Slow queries and latency under load are fixed from real plans and measurements.',
        points: [
          'Plan analysis, query rewrites, join order and method',
          'Index redesign, partitioning and archiving',
          'Lock contention and deadlock analysis',
          'Response time and throughput measured before and after, under the same conditions',
        ],
      },
      {
        id: 'migration',
        label: '04',
        title: 'Migration off Oracle',
        body: 'If Oracle licensing is a burden, each workload moves to PostgreSQL or KDBS.',
        points: [
          'An inventory of the Oracle features, SQL and PL/SQL you depend on',
          'A target per workload: PostgreSQL, KDBS, or staying on Oracle',
          'Converting the schema, SQL and procedural logic',
          'Moving the data, reconciling counts and totals, running in parallel, then switching',
        ],
      },
    ],
    databases: {
      eyebrow: 'Databases',
      title: 'The databases we work with',
      note: 'We compare how the same query runs on each of them, and we run a practice environment for all four on All About Database.',
      items: [
        { title: 'Oracle', body: 'Plans and hints, wait events, PL/SQL. Diagnosis and tuning before a move.' },
        { title: 'PostgreSQL', body: 'The usual target of a move off Oracle. MVCC and VACUUM, plans, indexes.' },
        { title: 'SQL Server', body: 'Plans and locking, wait statistics, index maintenance.' },
        { title: 'KDBS', body: 'The OLTP database Helloworld builds, supported by its engine developer.' },
      ],
    },
    migration: {
      eyebrow: 'Oracle migration',
      title: 'How a move off Oracle goes',
      note: 'Numbers that stay right come before lower costs. Each step moves on only after its results are checked.',
      steps: [
        { title: 'Assess', body: 'List the schema, SQL, PL/SQL, batch jobs and Oracle features in use, and rate how hard each workload is to move.' },
        { title: 'Choose targets', body: 'Pick PostgreSQL, KDBS or Oracle for each workload, with the expected effort and risks.' },
        { title: 'Convert and move', body: 'Convert the schema, SQL and procedural logic, move the data, and reconcile counts and totals.' },
        { title: 'Run in parallel, then switch', body: 'Run alongside the old system, compare results and performance, and switch each workload once it checks out.' },
      ],
    },
    engagement: { eyebrow: 'How we work', title: 'How we work' },
    cta: {
      title: 'Let’s decide together where to start.',
      body: 'The first two weeks are free. We look at the problem and the scope on your real system, and then you decide whether to sign.',
      button: 'Ask about a project',
    },
  },
  kdbs: {
    title: 'KDBS',
    description: 'KDBS is an OLTP database focused on keyed reads and writes and short transactions. Helloworld builds it and supports its adoption.',
    eyebrow: 'Product',
    heading: 'KDBS',
    tagline: 'An OLTP database for modern software',
    lead: 'If most of your work is orders, payments, bookings and ledgers, transactions that look up by key and finish quickly, there is no need to keep paying for a general-purpose commercial database for that part. KDBS focuses on exactly that scope, and Helloworld builds the engine and supports you in adopting and running it.',
    actions: { primary: 'Talk about adoption', sandbox: 'Try it in the sandbox' },
    why: {
      eyebrow: 'Why KDBS',
      title: 'Focused on transactions instead of everything',
      points: [
        {
          title: 'Only the scope you need',
          body: 'Instead of analytics, extensions and every kind of workload, the scope is keyed access, joins along keys and short transactions.',
        },
        {
          title: 'Fewer people to run it',
          body: 'No VACUUM-style maintenance jobs, plans that do not change overnight, and about 55 settings. It is designed for teams without a dedicated DBA.',
        },
        {
          title: 'Support from the engine developer',
          body: 'When something goes wrong, the engineer who built the engine looks at it. No vendor support queue in between.',
        },
      ],
    },
    numbers: {
      eyebrow: 'Benchmarks',
      title: 'Compared with PostgreSQL 18.6',
      note: 'Measured on the same machine with the same workload. The method and raw figures are published on the kdbs.dev blog.',
      items: [
        { metric: '1.25x', title: 'A whole workload, sooner', body: 'A backtest that loads, replays and checks market data finished in 13.8 s, against PostgreSQL’s 17.3 s.', href: 'https://kdbs.dev/blog/kdbs-vs-postgresql-18', link: 'Method' },
        { metric: '1.76–1.98x', title: 'Joins anchored on a key', body: 'Joins that start from a primary key ran at almost twice PostgreSQL’s rate.', href: 'https://kdbs.dev/blog/kdbs-vs-postgresql-18-statements', link: 'Method' },
        { metric: '12–25%', title: 'Lower write latency', body: 'A single-row INSERT or UPDATE inside a transaction took 0.75x to 0.88x of PostgreSQL’s median latency.', href: 'https://kdbs.dev/blog/kdbs-vs-postgresql-18-statements', link: 'Method' },
      ],
    },
    operations: {
      eyebrow: 'Operations',
      title: 'Little to operate',
      items: [
        { title: 'No cleanup jobs', body: 'An UPDATE writes in place, and the old version goes to an undo record that is recycled on its own. No VACUUM to schedule, no bloat to watch.' },
        { title: 'Plans do not change', body: 'A statement’s plan is fixed when it is parsed. No statistics to keep fresh, no plan that changes as the data grows.' },
        { title: 'One process, one file', body: 'One kds_server binary of about 7 MB runs as one process, and the data lives in one data file beside one write-ahead log.' },
        { title: 'About 55 settings', body: 'About 55 settings against 399 in PostgreSQL 18.6, and a one-line config starts it. A misspelled setting stops the server instead of being ignored.' },
      ],
    },
    integrity: {
      eyebrow: 'Correctness',
      title: 'The engine enforces the rules, not the application',
      items: [
        { title: 'Group limit assertions', body: 'SQL-92 CREATE ASSERTION, implemented as per-group COUNT(*) and SUM ceilings. A write that breaks a stock or credit limit is refused before it runs.' },
        { title: 'Identifiers never reused', body: 'A committed 48-bit primary key never points at another row, so a stored id cannot lead to the wrong row.' },
        { title: 'Durability per transaction', body: 'Each transaction chooses strict, group or relaxed, and the possible loss of each level is stated.' },
        { title: 'Errors you can act on', body: 'A refused statement returns the byte position of the token that caused it, so people and coding agents can fix it at once.' },
      ],
    },
    fit: {
      eyebrow: 'Scope',
      title: 'Where it fits, and where it does not',
      good: {
        head: 'A good fit for KDBS',
        items: [
          'Orders, payments, bookings and ledgers read and written by key',
          'Services where short transactions and low tail latency matter',
          'A small database per service',
          'Systems where code or AI agents write the SQL',
        ],
      },
      bad: {
        head: 'Better served by another database',
        items: [
          'Workloads built on large aggregations and analytics reports',
          'Workloads that depend on extensions or vendor-specific features',
          'Oracle SQL and PL/SQL that must run unchanged',
        ],
      },
      note: 'KDBS is not an Oracle-compatible database. In a move, Helloworld converts the SQL and procedural logic, and workloads that do not fit KDBS move to PostgreSQL or stay where they are.',
    },
    adoption: {
      eyebrow: 'Adoption',
      title: 'How adoption works',
      steps: [
        { title: 'Try the sandbox', body: 'Run SQL in the kdbs.dev sandbox, with nothing to install.' },
        { title: 'Pick a workload', body: 'Together we pick a workload in your system that suits KDBS, and the figures to compare.' },
        { title: 'Two free weeks', body: 'That one workload moves to KDBS and is measured against your current database under the same conditions.' },
        { title: 'Switch and run', body: 'After the results check out, the move happens in stages, and the engine developer supports you in production.' },
      ],
      terms: 'Ask us about licensing and terms.',
    },
    links: {
      eyebrow: 'More',
      title: 'Learn more',
      items: [
        { title: 'kdbs.dev', body: 'The KDBS site: design principles, architecture and measurements.', href: 'https://kdbs.dev/', link: 'Visit' },
        { title: 'Sandbox', body: 'Run SQL against KDBS in your browser, with sample tables ready.', href: 'https://kdbs.dev/sandbox', link: 'Try it' },
        { title: 'Documentation', body: 'Getting started, concepts, SQL reference, server configuration reference.', href: 'https://kdbs.dev/docs', link: 'Read the docs' },
        { title: 'Case study', body: 'The problem, the design decisions and the results so far.', href: '/projects/kdbs/', link: 'Read the case study' },
      ],
    },
    cta: {
      title: 'First, find out which workloads can move.',
      body: 'Tell us about your current database and workloads, and we will work out together what can move to KDBS or PostgreSQL, and in what order.',
      button: 'Talk about adoption',
    },
  },
  aad: {
    title: 'All About Database',
    description: 'All About Database is a learning site where you run Oracle, PostgreSQL, SQL Server and KDBS in the browser to learn database internals and SQL tuning.',
    eyebrow: 'Learn',
    heading: 'All About Database',
    lead: 'A database learning site built and run by Helloworld. You run four databases in the browser, with nothing to install, and work from how storage and transactions work to plans, tuning and operational checks. The material is in Korean.',
    visit: 'Visit database.devio.sh',
    url: 'https://database.devio.sh/',
    dbs: {
      eyebrow: 'Sandbox',
      title: 'Four databases, right in the browser',
      note: 'Run the same query on each database and compare the results and plans side by side.',
      items: [
        { title: 'Oracle 23ai', body: 'Practice plans, hints and partial-range processing.' },
        { title: 'PostgreSQL 17', body: 'Compare the same topics the PostgreSQL way.' },
        { title: 'SQL Server 2022', body: 'See the same tuning topics in SQL Server plans.' },
        { title: 'KDBS 3.4', body: 'Run fixed plans and group limit assertions yourself.' },
      ],
    },
    contents: {
      eyebrow: 'Contents',
      title: 'What it covers',
      items: [
        {
          label: '7 chapters',
          title: 'Hidden principles of databases',
          body: 'Where and how data is stored, and how it is updated safely, with how each DBMS differs.',
          points: ['Records and pages, the catalog, B+ trees and indexes', 'Transactions, WAL, durability', 'MVCC and isolation levels'],
        },
        {
          label: '28 lessons',
          title: 'SQL lessons',
          body: 'Step-by-step practice from SELECT basics to the advanced SQL used at work.',
          points: ['Conditions, NULL logic, paging, GROUP BY, joins', 'Subqueries, set operations, recursive CTEs', 'Window functions, gaps and islands, ROLLUP, PIVOT', 'Four lessons on the KDBS SQL dialect'],
        },
        {
          label: '57 scenarios',
          title: 'SQL tuning scenarios',
          body: 'Slow queries fixed without changing any table, only with rewrites, hints, join methods and partial-range processing.',
          points: ['19 for Oracle, 15 for PostgreSQL, 15 for SQL Server, 8 for KDBS', 'Transformed index columns, keyset paging, scalar subqueries, join order', 'Nested loops vs hash joins, subquery unnesting, the NULL trap in NOT IN'],
        },
        {
          label: '21 guides',
          title: 'Operations guides',
          body: 'What to check on a running database, and how.',
          points: ['Sessions, locks and blocking, long transactions, wait events', 'Top SQL, cached plans, optimizer statistics, plan stability', 'Space and object size, index maintenance, log management', 'Privileges and auditing, backup and recovery, parameters, replication'],
        },
        {
          label: '50+ pages',
          title: 'DB wiki',
          body: 'One page per product feature, such as PostgreSQL TOAST, the InnoDB buffer pool or Oracle LOBs: how it works, how it is set, how to check it.',
        },
      ],
    },
    why: {
      eyebrow: 'Why it matters',
      title: 'The engineer who writes it diagnoses your database',
      body: 'The tuning scenarios and operations guides on All About Database are the same work Helloworld does for clients. The checks in the operations guides are the checks of operations support, and the methods in the tuning scenarios are the ones used in performance tuning. See the level of the work for yourself before you sign anything.',
      services: 'See the services',
    },
  },
  tools: {
    title: 'Tools',
    description: 'Free productivity tools in development at Helloworld: an SSH client, a database tool and an API testing tool.',
    eyebrow: 'Free tools',
    heading: 'Free productivity tools for developers',
    lead: 'Helloworld is building tools for its own daily work and will release them free. Connecting to servers, checking databases and calling APIs: the three things we open most when working on a database problem.',
    status: 'In development',
    items: [
      { label: 'SSH', title: 'SSH client', body: 'An SSH client for connecting to servers and managing sessions.' },
      { label: 'Database', title: 'Database tool', body: 'A tool for connecting to databases, running queries and checking results and plans.' },
      { label: 'API', title: 'API testing tool', body: 'A tool for writing and sending HTTP API requests and checking the responses.' },
    ],
    price: { title: 'All free', body: 'All three tools will be offered free. Release dates and supported platforms will be posted on this page as they are ready.' },
    cta: {
      title: 'Hear when they launch.',
      body: 'Leave “tool launch” in the inquiry form, and we will email you when they are released.',
      button: 'Get notified',
    },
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
