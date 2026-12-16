import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that reflect how this website really works (no
 * customer accounts, no tracking cookies, no payments on the site; forms only
 * prepare a WhatsApp message). Bracketed placeholders mark details the
 * operator still has to supply. Have them reviewed, ideally by a lawyer;
 * while `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-16';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“FlexIPTV”, “we”, “us”)` : 'FlexIPTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'FlexIPTV Terms of Service: Orders, Screens & Household Use',
    metaDescription: 'FlexIPTV terms of service for the best IPTV subscription: how an order is confirmed, how many screens each plan allows, household use, refunds and support.',
    description: 'The rules for using this website and for subscribing to a FlexIPTV plan.',
    sections: [
      { h: '1. Who these terms are for', p: [`These terms cover everyone who visits ${domain} and every subscription supplied by ${operator}. Placing an order means you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What we provide', p: ['FlexIPTV gives you access to an internet television service. Once your order is confirmed we send a login that you enter into a compatible player app made by someone else. We do not build, sell or control those apps.', 'The channel and VOD line-up changes over time. If one channel is important to you, ask [the team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and paying', p: ['Orders are placed by messaging us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. The website itself takes no payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Every plan allows a set number of screens to play at the same time. You may install the player on more devices, but only that many can stream together.', 'Your login is for your own household. Sharing it with people outside your home, reselling it or publishing it online is not allowed, and such lines may be suspended. Resale is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service for anything unlawful, not to disrupt it, not to record or redistribute streams and not to get around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We aim to keep the service running smoothly, yet the result also depends on your internet line, your device and third-party apps, which we do not control. We cannot promise uninterrupted service.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. Our [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['To the extent the law permits, FlexIPTV is not liable for indirect or consequential loss arising from use of the service. Nothing here removes your legal rights as a consumer.'] },
      { h: '10. Changes to these terms', p: ['We may revise these terms from time to time. The date at the top of the page shows the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms can go to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'FlexIPTV Privacy Policy: No Accounts or Tracking Cookies',
    metaDescription: 'FlexIPTV privacy policy: no user accounts or tracking cookies, forms that only open WhatsApp, the little subscription data we keep and your data rights.',
    description: 'What this website and the FlexIPTV team collect, why we collect it, and your choices.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} handles personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['The website has no customer accounts and does not save what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a prepared message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data such as IP address, browser type and requested pages in order to deliver the site securely.'] },
      { h: '3. Cookies and local storage', p: ['We use no advertising or analytics cookies. The site keeps a single session flag in your browser so the WhatsApp tip stays closed once you dismiss it. If that ever changes, we will update this policy and ask for consent where required.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your number, profile name and messages. We use them to reply, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, whose own privacy policy covers how it handles messages.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is necessary: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept while they are needed to run the service and meet legal duties, then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. We share it only with providers needed to operate the service, or when the law demands it.'] },
      { h: '8. Your rights', p: [`To see, correct or erase your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['This policy may change. The “last updated” date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'FlexIPTV Refund Policy: 5 Days to Report a Technical Fault',
    metaDescription: 'FlexIPTV refund policy: report a technical fault within 5 days of purchase and, if our team cannot fix it, you can ask for a refund. Full conditions.',
    description: 'When a FlexIPTV subscription can be refunded and how to ask for it.',
    sections: [
      { h: '1. Check first, then buy', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or particular channels before you pay. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If we cannot solve it in that time, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask for a refund, message us on [WhatsApp](/contact/) with your order details and a brief description of the fault.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot solve. They normally do not apply where the cause is an internet line below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try a fix first', p: ['Most problems, such as [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/stop-iptv-buffering/), are fixed quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds go back through the original payment method where possible. How long it takes depends on that method.'] },
      { h: '6. Your statutory rights', p: ['This policy does not limit any rights you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'FlexIPTV DMCA & Copyright Policy: Notices & Counters',
    metaDescription: 'FlexIPTV DMCA and copyright policy: how rights holders send a notice, what it must include, how counter-notices work and how repeat infringement is handled.',
    description: 'How rights holders can raise a copyright concern with FlexIPTV, and how counter-notices work.',
    sections: [
      { h: '1. Where we stand', p: ['FlexIPTV respects the rights of content owners and expects its customers to do likewise. We review every copyright notice and act on valid ones, which can mean removing or disabling access to the material concerned.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should include:`], list: ['A physical or electronic signature of the rights holder or of a person authorised to act for them', 'A description of the copyrighted work you believe has been infringed', 'The material or channel concerned, described precisely enough for us to find it', 'Your full name, postal address, phone number and email address', 'A statement that you believe in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed by mistake, you may send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or end the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this website belong to their owners and appear only to describe [compatibility](/devices/). Naming them does not imply endorsement.'] },
    ],
  },
};
