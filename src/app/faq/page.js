import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { allFaq, faqCategories } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FlexIPTV FAQ: Free Trial, Screens, Devices & Refunds';
const description =
  'FlexIPTV FAQ about the best IPTV subscription: 50,000+ channels, 200,000+ VOD, a free trial, 1 to 3 screens, supported devices, renewals and the 5-day refund.';
const path = '/faq/';

export const metadata = buildMetadata({ title, description, path });

export default function FaqPage() {
  const crumbs = [{ name: 'FAQ', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'FAQPage' }), breadcrumbLd(crumbs), faqLd(allFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="FAQ"
        title="Your FlexIPTV questions, answered"
        lead="The questions people ask before and after subscribing, grouped by topic. For step-by-step fixes, open the [support centre](/support/)."
      >
        <nav aria-label="FAQ topics" className="chip-row">
          {faqCategories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="chip">{c.title}</a>
          ))}
        </nav>
      </PageHero>

      <section className="section">
        <div className="container faq-layout">
          {faqCategories.map((c, i) => (
            <div key={c.id} id={c.id} className="faq-group">
              <h2><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span> {c.title}</h2>
              <FaqAccordion items={c.items} defaultOpen={-1} />
            </div>
          ))}
          <p className="muted">
            After setup steps? Each device has its own <Link href="/installation/">install guide</Link>.
          </p>
        </div>
      </section>

      <CtaBand
        title="Can’t find your question?"
        text="A person replies on WhatsApp at any hour, or you can use the [contact form](/contact/)."
        primary={{ href: '/free-trial/', label: 'Get a free trial' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
