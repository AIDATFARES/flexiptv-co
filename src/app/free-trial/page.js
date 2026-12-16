import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FlexIPTV Free Trial: Test 50,000+ Channels in 4K First';
const description =
  'FlexIPTV lets you try the best IPTV subscription free: test access to 50,000+ channels and 200,000+ VOD titles in 4K on your own TV, with no card and 24/7 help.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Answer a few short questions', text: 'Your device, your player app and the channels you want to test. It takes about a minute.' },
  { icon: 'whatsapp', title: 'Send it through WhatsApp', text: 'The form opens WhatsApp with your answers written out. All that is left is pressing send.' },
  { icon: 'play', title: 'Watch, then decide', text: 'We reply with test access. Judge for yourself how the picture holds up on your TV and your line.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Ask for your free FlexIPTV test"
        lead="A fair test happens in your own living room: your TV, your internet and the channels you really watch. FlexIPTV gives free trial access on request, with no card and no strings. Pick a [plan](/pricing/) afterwards only if you liked it."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial works">
            <h2 className="heading-style trial-aside__title">How the test works</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Prepare for the test by reading the <Link href="/blog/pick-the-right-iptv-plan/">plan guide</Link> and the <Link href="/installation/">install guide</Link> for your device.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">Good to know</span>
            <h2 id="tfaq-title">Trial questions answered</h2>
            <p>Something else on your mind? <Link href="/contact/">Talk to the team</Link> any time.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
