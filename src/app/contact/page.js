import Link from 'next/link';
import Icon from '@/components/Icon';
import { ContactForm } from '@/components/Forms';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero } from '@/components/ui';
import { facts, site, whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FlexIPTV Contact: Chat With Support on WhatsApp 24/7';
const description =
  'FlexIPTV answers on WhatsApp 24/7: ask about a free trial, a channel check, device setup, the best IPTV subscription plan for your home or the reseller program.';
const path = '/contact/';

export const metadata = buildMetadata({ title, description, path });

const expect = [
  { icon: 'clock', title: 'How fast we answer', text: `The team is online ${facts.supportHours || 'around the clock'}, weekends and holidays included.` },
  { icon: 'search', title: 'Need an answer right now?', text: 'Many fixes are already explained in the support centre and the FAQ.', href: '/support/', cta: 'Browse the help articles' },
  { icon: 'doc', title: 'What to include', text: 'Your device model, the player app you use and a photo of any error message. With those three, a single reply is usually enough.' },
];

export default function ContactPage() {
  const crumbs = [{ name: 'Contact', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'ContactPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Contact"
        title="Talk to the FlexIPTV team"
        lead="WhatsApp is the quickest route to FlexIPTV, at any hour. Ask about [plans](/pricing/), check a channel, request a [free trial](/free-trial/) or get help [installing](/installation/)."
      />

      <section className="section">
        <div className="container contact-grid">
          <ContactForm />
          <div className="contact-side">
            <div className="card contact-card contact-card--wa">
              <div className="icon-badge"><Icon name="whatsapp" /></div>
              <h2>Talk to us on WhatsApp</h2>
              <p>No form to fill in. Just start chatting.</p>
              <WhatsAppButton message={whatsappMessages.general} block>Write on WhatsApp</WhatsAppButton>
            </div>
            {site.contact.email && (
              <div className="card contact-card">
                <div className="icon-badge"><Icon name="mail" /></div>
                <h2>Email</h2>
                <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
              </div>
            )}
            {expect.map((e) => (
              <div key={e.title} className="card card--quiet contact-tip">
                <Icon name={e.icon} />
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                  {e.href && <Link href={e.href} className="text-link">{e.cta} <Icon name="arrow" /></Link>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
