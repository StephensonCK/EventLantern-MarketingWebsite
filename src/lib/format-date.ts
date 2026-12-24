const formatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });

/** "December 3, 2026" from an ISO string, or an empty string. */
export const formatDate = (iso: string) => (iso ? formatter.format(new Date(iso)) : '');
