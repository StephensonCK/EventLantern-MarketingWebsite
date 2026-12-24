// Single source of truth for the EventLantern vs Swoogo page.
// Swoogo claims describe its public pricing page, are worded as such, and carry a date.
// Re-verify every row against the source before changing AS_OF. The `cvent` key holds the competitor column.

import type { Row, Source } from './comparison-cvent';

export const AS_OF = 'December 2026';

export const TRADEMARK_NOTE =
  'Swoogo is a trademark of its owner. EventLantern is not affiliated with or endorsed by Swoogo. Information about Swoogo comes from its public pricing page as of ' +
  AS_OF +
  ' and may have changed. Check with the vendor for current terms.';

export const sources: Source[] = [{ id: 'pricing', label: 'Swoogo: published pricing page', href: 'https://swoogo.events/pricing' }];

export const rows: Row[] = [
  {
    "topic": "Published pricing",
    "eventlantern": "Free, $49/mo, and $249/mo, with every limit listed.",
    "cvent": "Professional lists $11,800 per year, plus sales tax where it applies. Enterprise has no listed price.",
    "sourceIds": [
      "pricing"
    ]
  },
  {
    "topic": "Getting started",
    "eventlantern": "Self-serve. Create an event the same day, with no sales call.",
    "cvent": "Book a demo or talk to sales.",
    "sourceIds": [
      "pricing"
    ]
  },
  {
    "topic": "Free plan",
    "eventlantern": "Yes. One active event, up to 50 attendees, no credit card. Paid registration starts on Starter ($49/mo).",
    "cvent": "No free plan listed on the pricing page.",
    "sourceIds": [
      "pricing"
    ]
  },
  {
    "topic": "Event and registration limits",
    "eventlantern": "Starter: three events, 500 attendees each. Professional: unlimited events, 5,000 attendees each.",
    "cvent": "Professional lists unlimited events and unlimited registrations.",
    "sourceIds": [
      "pricing"
    ]
  },
  {
    "topic": "Team members",
    "eventlantern": "Team collaboration is included on every plan.",
    "cvent": "Professional lists one full user and one reporting user.",
    "sourceIds": [
      "pricing"
    ]
  },
  {
    "topic": "Virtual events",
    "eventlantern": "Included on every plan, with Zoom and Microsoft Teams integrations.",
    "cvent": "Built-in Event Hub, with any streaming provider.",
    "sourceIds": [
      "pricing"
    ]
  },
  {
    "topic": "API",
    "eventlantern": "No API access.",
    "cvent": "Lists a REST API and outbound webhooks.",
    "sourceIds": [
      "pricing"
    ]
  },
  {
    "topic": "Mobile app",
    "eventlantern": "No native app. Attendees use a mobile website.",
    "cvent": "Mobile event apps are a premium add-on.",
    "sourceIds": [
      "pricing"
    ]
  }
];

export const whereTheyFit = [
  {
    "title": "You need more than 5,000 attendees per event",
    "body": "Swoogo lists unlimited registrations. EventLantern handles up to 5,000 attendees per event today."
  },
  {
    "title": "You need an API or single sign-on",
    "body": "Swoogo lists a REST API, and single sign-on as an add-on. EventLantern offers neither today."
  },
  {
    "title": "You need a native event app",
    "body": "Swoogo sells mobile event apps as an add-on. EventLantern is used as a mobile website."
  },
  {
    "title": "You need many ready-made integrations",
    "body": "Swoogo lists 30 or more. EventLantern connects the nine named on its integrations page."
  }
];

export const faqs = [
  {
    "question": "How much does Swoogo cost compared with EventLantern?",
    "answer": "As of December 2026, Swoogo lists its Professional plan at $11,800 per year. EventLantern Professional is $249 per month, Starter is $49 per month, and the Free plan is $0, all month to month."
  },
  {
    "question": "Does EventLantern charge a fee on ticket sales?",
    "answer": "No. EventLantern adds no markup. Stripe charges its own processing fee of 2.9% + $0.30 per card transaction."
  },
  {
    "question": "Can I try EventLantern without a demo?",
    "answer": "Yes. The Free plan covers one active event with up to 50 attendees, with no credit card and no sales call."
  },
  {
    "question": "Who is EventLantern not for?",
    "answer": "If you run one free meetup a year, a free-ticket marketplace may serve you better. If you need SSO, API access, a custom event app, or more than 5,000 attendees at one event, another platform is the better choice."
  }
];
