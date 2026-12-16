import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FlexIPTV Features: EPG Guide, 4K Streams & 3 Login Types';
const description =
  'FlexIPTV features of the best IPTV subscription: 50,000+ channels, 200,000+ VOD, 4K and Full HD, an EPG guide, Xtream, M3U and MAG logins and 24/7 support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV with a guide that is easy to read',
    text: 'Channels are sorted by type and country, each with its logo and the show on air. Hop between sport, news and entertainment with the remote and pin your favourites to the top.',
    points: ['50,000+ live channels', 'What is on now and next', 'Favourites and recent channels in most players'],
    image: '/images/player/fx-abc-morning-show.webp',
    alt: 'FlexIPTV player listing local stations of a network by city, with a morning show on air and the programme timeline underneath',
    w: 1920,
    h: 980,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles for when live TV is not enough',
    text: 'Films and series sit in their own sections with posters and ratings. Episodes follow season order, and most players pick up at the minute you left.',
    points: ['Films and full series', 'Posters, ratings and short plots', 'Resume where you stopped in most players'],
    image: '/images/player/fx-netflix-4k-series.webp',
    alt: 'A FlexIPTV 4K series category shown as rows of posters, each with a year and a rating',
    w: 1920,
    h: 952,
  },
  {
    eyebrow: 'Live sport',
    title: 'Game night, every night',
    text: 'Basketball, hockey, baseball, football and motorsport each get their own groups, and many games have a channel to themselves, so your match is quick to find.',
    points: ['Sports networks plus one channel per game', 'Kick-off times shown in the guide', 'Up to 3 screens, so two people can follow different games'],
    image: '/images/player/fx-nba-summer-league.webp',
    alt: 'FlexIPTV player playing a basketball game on a dedicated channel beside the list of sports channels',
    w: 1920,
    h: 946,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What is inside a FlexIPTV subscription"
        lead="A FlexIPTV subscription bundles live TV, an on-demand library, a TV guide and several ways to sign in. Here is what each part means in daily use, so you know what you get before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things every FlexIPTV plan includes" id="all-features-title">
            Every [plan](/pricing/) includes all of them, whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to log in" id="login-title">
            We send the login that fits your device. The [login types help article](/support/getting-started/#login-types) explains all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address with a username and a password. It brings in the groups, the EPG and the VOD library in one go, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single web link that almost every player accepts, for example <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try these features on your own TV"
        text="Ask for a [free trial](/free-trial/) or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose a plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
