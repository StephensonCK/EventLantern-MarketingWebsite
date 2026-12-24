// Single source of truth for the EventLantern vs Accelevents page.
// Accelevents claims describe its public pricing page, are worded as such, and carry a date.
// Re-verify every row against the source before changing AS_OF. The `cvent` key holds the competitor column.

import type { Row, Source } from './comparison-cvent';

export const AS_OF = 'December 2026';

export const TRADEMARK_NOTE =
  'Accelevents is a trademark of its owner. EventLantern is not affiliated with or endorsed by Accelevents. Information about Accelevents comes from its public pricing page as of ' +
  AS_OF +
  ' and may have changed. Check with the vendor for current terms.';

export const sources: Source[] = [{ id: 'pricing', label: 'Accelevents: published pricing page', href: 'https://www.accelevents.com/pricing' }];

export const rows: Row[] = [
  {
    "topic": "Published pricing",
    "eventlantern": "Free, $49/mo, and $249/mo, with every limit listed.",
    "cvent": "Professional starts at $7,500 per event. Business starts at $13,500 per year for unlimited events. Add-ons are optional.",
    "sourceIds": [
      "pricing"
    ]
  },
  {
    "topic": "Getting started",
    "eventlantern": "Self-serve. Create an event the same day, with no sales call.",
    "cvent": "The pricing page leads to a demo or a pricing request.",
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
    "topic": "Ticket fees",
    "eventlantern": "No EventLantern markup. Stripe charges 2.9% + $0.30 per card transaction.",
    "cvent": "Lists no transaction fees on all plans. Ask your payment processor what it charges.",
    "sourceIds": [
      "pricing"
    ]
  },
  {
    "topic": "Virtual events",
    "eventlantern": "Included on every plan, with Zoom and Microsoft Teams integrations.",
    "cvent": "Listed as a paid add-on on every plan.",
    "sourceIds": [
      "pricing"
    ]
  },
  {
    "topic": "Sponsors, exhibitors, lead capture",
    "eventlantern": "Included on Professional ($249/mo).",
    "cvent": "Sponsor tracking, exhibitor portal, and lead capture listed on all plans. Exhibitor lead retrieval is a paid add-on.",
    "sourceIds": [
      "pricing"
    ]
  },
  {
    "topic": "CRM and automation",
    "eventlantern": "HubSpot, Salesforce, and Zapier on Professional.",
    "cvent": "HubSpot, Salesforce, Marketo, Pardot, and Zapier listed on all plans.",
    "sourceIds": [
      "pricing"
    ]
  },
  {
    "topic": "Mobile app",
    "eventlantern": "No native app. Attendees use a mobile website.",
    "cvent": "Mobile event app listed as a paid add-on.",
    "sourceIds": [
      "pricing"
    ]
  }
];

export const whereTheyFit = [
  {
    "title": "You need an API or single sign-on",
    "body": "Accelevents lists API access on its Enterprise and White Label plans and single sign-on as an add-on. EventLantern offers neither today."
  },
  {
    "title": "You need a branded or native event app",
    "body": "Accelevents sells event apps as add-ons. EventLantern is used as a mobile website."
  },
  {
    "title": "You need a choice of payment processors",
    "body": "Accelevents lists ten processors and gateways. EventLantern takes payments through Stripe."
  },
  {
    "title": "You run events above 5,000 attendees",
    "body": "EventLantern handles up to 5,000 attendees per event today."
  }
];

export const faqs = [
  {
    "question": "How much does Accelevents cost compared with EventLantern?",
    "answer": "As of December 2026, Accelevents lists Professional from $7,500 per event and Business from $13,500 per year. EventLantern publishes Free at $0, Starter at $49 per month, and Professional at $249 per month, all month to month."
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
