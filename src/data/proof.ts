// Proof from real people and real numbers. Every block that reads this file stays off the page
// until its entry is filled in, so nothing here may be invented or left as placeholder text.
// Photos go in public/proof/ and are referenced as '/proof/<file>'.

/** A real count from analytics, e.g. { figure: '1,240', label: 'registrations processed', asOf: 'December 2026' }. */
export const usage: { figure: string; label: string; asOf: string } | null = null;

/** Real users only, quoted with their permission. Aim for 3 to 5. */
export const testimonials: { firstName: string; role: string; photo: string; quote: string }[] = [];

export const founder: { name: string; role: string; photo: string; linkedin: string; why: string } | null = null;

export interface CaseStudy {
  slug: string;
  organization: string;
  title: string;
  description: string;
  lede: string;
  eventDate: string;
  /** `photo` stays off the page until a file is in public/proof/. */
  person: { name: string; role: string; photo?: string };
  /** Also the homepage quote. */
  quote: string;
  modules: string[];
  sections: { title: string; body: string; quote?: string }[];
}

/** Published only with the organization's approval. */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'groundswell-startups',
    organization: 'Groundswell Startups',
    title: 'How Groundswell Startups ran Pitch the Future',
    description:
      'Groundswell Startups moved from spreadsheets and Google Forms to EventLantern for Pitch the Future, with over 100 RSVPs and volunteer-run check-in.',
    lede: 'Over 100 RSVPs, with volunteers checking attendees in.',
    eventDate: 'November 13, 2026',
    person: { name: 'Marifer Sagastume', role: 'Managing Director', photo: '/proof/marifer-sagastume.jpg' },
    quote:
      'I will recommend it to other startup incubators organizing community events who want to personalize and get specialized support from the founder of this platform.',
    modules: ['Details', 'Registration', 'Attendees', 'Website', 'Check-in', 'Emails', 'Sponsors'],
    sections: [
      {
        title: 'Before',
        body: 'Groundswell Startups managed events with spreadsheets for check-in and Google Forms.',
        quote:
          'We were hoping to have a better way to track attendance and an easy link to attach to our website to promote our events.',
      },
      {
        title: 'What we worked out together',
        body: 'Early on, website customization was limited. Over email, the team and Courtney worked through what they needed, including an RSVP page closer to Groundswell\u2019s branding and a problem with the RSVP confirmation email.',
      },
      {
        title: 'Result',
        body: 'Over 100 people RSVP\u2019d, and volunteers used Check-in to get attendees in quickly.',
      },
      {
        title: 'What they\u2019d do differently',
        body: 'Many people arrived without an RSVP, and the team didn\u2019t know they could check them in manually. Doing so would have made their attendance numbers more accurate.',
      },
    ],
  },
];

/** Live review profiles and dated press mentions, e.g. { source: 'G2', detail: '4.8 from 12 reviews', date: 'March 2027', href: '...' }. */
export const thirdParty: { source: string; detail: string; date: string; href: string }[] = [];
