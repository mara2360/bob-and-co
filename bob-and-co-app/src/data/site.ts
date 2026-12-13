/** Business details used across the site. Change them here and every page updates. */
export const SITE = {
  name: 'Bob & Co.',
  phone: '(612) 555-0142',
  tel: '+16125550142',
  area: 'Twin Cities Metro',
  state: 'Minnesota',
  hoursShort: 'Mon–Fri, 9am–6pm',
  hoursLong: 'Monday–Friday, 9:00 AM – 6:00 PM',
  instagramUrl: 'https://www.instagram.com/',
  instagramHandle: '@bobandco',
} as const;

export const SERVICE_SLUGS = ['kitchens', 'bathrooms', 'basements', 'garage-builds', 'flooring'] as const;
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

/**
 * Form delivery. Fill in ONE before launch, or the form only shows a preview message.
 * FORM_ENDPOINT: a form service URL (for example Formspree "https://formspree.io/f/xxxx"),
 *                which emails each inquiry and supports photo uploads.
 * CONTACT_EMAIL: fallback that opens the visitor's email app with the message filled in.
 */
export const FORM_ENDPOINT = '';
export const CONTACT_EMAIL = '';
