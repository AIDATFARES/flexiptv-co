/**
 * FlexIPTV — central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * instead of guessing. Only enter facts that are true for FlexIPTV.
 */

export const site = {
  name: 'FlexIPTV',
  shortName: 'FlexIPTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Flex IPTV', 'Flexiptv', 'Flex TV', 'FlexIPTV subscription', 'flexiptv.co'],
  /** Date of the last meaningful content update — used as the sitemap lastmod. */
  contentUpdated: '2026-12-16',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.flexiptv.co',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'IPTV for live sport, films and series on every screen, up to 4K.',
  description:
    'FlexIPTV is an IPTV subscription for viewers in the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series, EPG, 1 to 3 screens and 24/7 WhatsApp support.',
  ogImage: '/og/flexiptv-share.png',
  themeColor: '#0d1520',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi FlexIPTV, could you tell me more about your IPTV plans?',
  header: 'Hi FlexIPTV, I have one question before I order.',
  support: 'Hi FlexIPTV, I need a hand with my setup.',
  help: (topic) => `Hello FlexIPTV, I checked "${topic}" in your help centre and still need assistance.`,
  installation: (device) => `Hello FlexIPTV, please help me set up the service on my ${device}.`,
  plan: (planLabel, devices) =>
    `Hi FlexIPTV, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. How do we proceed?`,
  planPrice: (planLabel, devices, price) =>
    `Hi FlexIPTV, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. How do we proceed?`,
  channels: 'Hi FlexIPTV, are the channels I watch part of your line-up?',
  category: (name) => `Hello FlexIPTV, I would like more information about your ${name} section.`,
  freeTrial: 'Hi FlexIPTV, can I get a free trial to test the service?',
  reseller: (credits, price) =>
    credits
      ? `Hi FlexIPTV, I would like the ${credits}-credit reseller pack (${price}).`
      : 'Hi FlexIPTV, please tell me how your reseller program works.',
  resellerDemo: 'Hi FlexIPTV, could you show me the reseller panel before I buy credits?',
  footer: 'Hi FlexIPTV, I would like to ask your team something.',
};
