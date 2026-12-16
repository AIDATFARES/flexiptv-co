import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FlexIPTV About Us: Who Runs the Flex IPTV Service';
const description =
  'FlexIPTV, also searched as Flex IPTV: who we are, how the IPTV service works and what you get, 50,000+ channels, 200,000+ VOD and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'Facts in the open', text: 'Prices, install guides and [policies](/terms-of-service/) are public, so you choose with the full picture in front of you.' },
  { icon: 'devices', title: 'Gear you own', text: 'FlexIPTV plays on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide per device', text: 'Each [install guide](/installation/) deals with a single device, so you read only the steps that apply.' },
  { icon: 'chat', title: 'Real people answer', text: 'Your message lands with a team member who looks at your actual setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About FlexIPTV"
        lead="FlexIPTV, a name many people also type as Flex IPTV, is a [4K IPTV service](/features/) for people who want live TV, sport and movies on their own schedule, with no cable contract, no dish and no technical know-how needed."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/hero-movie-night.webp" alt="A family laughing together on the sofa with bowls of popcorn, the kind of evening FlexIPTV is made for" width={2600} height={1733} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What FlexIPTV does</h2>
            <p>
              We bring live channels and an on-demand library to you through your home internet, in up to 4K. Put a player on a <Link href="/devices/">device you already own</Link>, type in the login we send, and the whole line-up appears sorted by type and country.
            </p>
            <h2>Why we built FlexIPTV</h2>
            <p>
              Few homes watch on just one screen any more. The match is on in the lounge, someone binges a series on a tablet and the news runs on a phone. FlexIPTV is designed around that: <Link href="/pricing/">plans you can read in one glance</Link>, a <Link href="/free-trial/">free trial</Link> before you commit and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="FlexIPTV at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four promises we keep" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Built for the USA, Canada and Europe</h2>
          <p>
            FlexIPTV looks after viewers in the USA, Canada and Europe. The line-up holds national and local channels from those regions plus packages from the rest of the world. Hunting for something specific? Read the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>A reseller panel for partners</h2>
          <p>
            Independent sellers can offer FlexIPTV to their own customers via the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs priced as they like.
          </p>
          <h2>Respecting rights holders</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and valid notices from rights holders are acted on.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Prefer to talk to a person first?" text="Write to us on WhatsApp before you buy. Many answers already sit in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
