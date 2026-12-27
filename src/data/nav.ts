// Header menu groups. The footer shares the solution links so the two never drift apart.

export interface NavLink {
  label: string;
  href: string;
  /** Draws a divider above this link in its panel. */
  divider?: boolean;
}

export interface NavGroup {
  label: string;
  /** Set for a top-level item that is a plain link. */
  href?: string;
  links?: NavLink[];
  /** Whether the page at `path` (no trailing slash) belongs to this section. */
  matches: (path: string) => boolean;
}

export const solutionLinks: NavLink[] = [
  { label: 'Conference management', href: '/solutions/conference-management-software' },
  { label: 'Registration and ticketing', href: '/solutions/event-registration-software' },
  { label: 'Virtual and hybrid events', href: '/solutions/virtual-and-hybrid-event-software' },
  { label: 'Sponsors and exhibitors', href: '/solutions/sponsor-and-exhibitor-management-software' },
  { label: 'Check-in and badges', href: '/solutions/event-check-in-and-badge-printing' },
  { label: 'Signage planning', href: '/solutions/event-signage-planning' },
  { label: 'Event websites', href: '/solutions/event-website-builder' },
  { label: 'Meetups and workshops', href: '/solutions/meetup-and-workshop-management-software' },
];

const under = (path: string, base: string) => path === base || path.startsWith(`${base}/`);

export const navGroups: NavGroup[] = [
  {
    label: 'Platform',
    links: [
      { label: 'Features', href: '/#features' },
      { label: 'Integrations', href: '/integrations' },
      { label: 'Security', href: '/security' },
      { label: 'Compare platforms', href: '/compare', divider: true },
    ],
    matches: (path) =>
      ['/', '/integrations', '/security', '/compare'].includes(path) ||
      path.startsWith('/eventlantern-vs-') ||
      path.endsWith('-alternative'),
  },
  {
    label: 'Solutions',
    links: [...solutionLinks, { label: 'All solutions', href: '/solutions', divider: true }],
    matches: (path) => under(path, '/solutions'),
  },
  {
    label: 'Pricing',
    href: '/pricing',
    matches: (path) => path === '/pricing',
  },
  {
    label: 'Resources',
    links: [
      { label: 'Planning resources', href: '/resources' },
      { label: 'Blog', href: '/blog' },
      { label: 'Case studies', href: '/company/case-studies' },
    ],
    matches: (path) =>
      under(path, '/resources') || under(path, '/blog') || under(path, '/case-studies') || under(path, '/company/case-studies'),
  },
  {
    label: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Why EventLantern', href: '/why' },
      { label: 'Contact', href: '/contact' },
    ],
    matches: (path) => ['/about', '/why', '/contact'].includes(path),
  },
];
