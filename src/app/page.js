import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'FlexIPTV Subscription – 50,000+ Channels, 4K & Free Trial';
const description =
  'FlexIPTV gives you the best IPTV subscription for sport, films and series: 50,000+ channels, 200,000+ VOD, 4K quality, a free trial and 24/7 WhatsApp help.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: full-width lifestyle photo, soft dark overlay, centred copy */}
      <section className="lu-hero" aria-labelledby="hero-title">
        <Image
          src="/images/hero-movie-night.webp"
          alt="A mother and her two daughters laughing and sharing popcorn on the sofa during a movie night, watching TV with FlexIPTV"
          fill
          sizes="100vw"
          priority
          unoptimized
          className="lu-hero__img"
        />
        <div className="lu-hero__shade" aria-hidden="true" />
        <div className="container lu-hero__inner">
          <p className="mi-hero__pill">
            <b>4K</b> {homeFrom ? `IPTV plans from ${homeFrom}` : 'The FlexIPTV service'}
          </p>
          <h1 id="hero-title">
            FlexIPTV: live sport, films and series on every screen you own
          </h1>
          <p className="lead">
            Open the app, pick a channel and watch. FlexIPTV brings <Link href="/channels/">50,000+ live channels</Link> and a 200,000+ title VOD library to the <Link href="/devices/">TV, stick or phone already in your home</Link>, in up to 4K. Each device has a short <Link href="/installation/">setup guide</Link>, and a free trial lets you try it before paying.
          </p>
          <div className="btn-row btn-row--center">
            <Link href="/pricing/" className="btn btn--primary btn--lg">
              Compare the plans <Icon name="arrow" />
            </Link>
            {facts.freeTrial && (
              <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                Ask for a free trial
              </WhatsAppButton>
            )}
          </div>
        </div>
      </section>

      {/* Key facts (the only section between hero and plans) */}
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

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV plans & prices" title="Pick the FlexIPTV plan that fits your home" id="plans-title">
            All plans carry the same [channel line-up](/channels/), VOD library, 4K and Full HD, EPG guide and [24/7 support](/support/). What changes is the length, 3, 6 or 12 months, and the number of screens. Longer plans cost less per month.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Poster strip */}
      <section className="section section--alt" aria-labelledby="posters-title">
        <div className="container">
          <SectionHead eyebrow="Movies & series on demand" title="A film and series shelf that never runs dry" id="posters-title">
            New releases, long-running shows and family films sit in a 200,000+ title [VOD library](/features/) with posters, years and short plots.
          </SectionHead>
          <PosterStrip />
        </div>
      </section>

      {/* Player screenshot showcase */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="What the FlexIPTV player looks like" id="gallery-title">
            Genuine captures from a player app: a live match beside its schedule, local and network stations, premium drama, films and full series. It all comes with one [FlexIPTV plan](/pricing/), and the [channels page](/channels/) shows how the groups are laid out.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want to see these channels on your own TV?</p>
              <p>Check the <Link href="/pricing/">plans</Link>, look up your <Link href="/devices/">device</Link>, or ask whether a channel you follow is in the line-up.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Check a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Three steps between you and your first channel" id="how-title">
            No installer, no dish on the roof and no box to rent. A [supported device](/devices/) and your home internet are enough.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Content sections */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Browse live TV and VOD by what you feel like watching" id="cats-title">
            Sport, films, news, kids and world TV each get their own corner, so a match or the next episode is only a few taps away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="One login, every screen at home" id="devices-title">
            FlexIPTV plays on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and PCs. Every device has its own walkthrough.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All supported devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Sell IPTV under your own name with FlexIPTV</h2>
              <p className="lead">
                Buy credits in bulk, create client lines in your own panel and set your own prices. One credit covers one month of one connection, and packs start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">See the reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>A personal panel</strong> for creating, renewing and following client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit bundles</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp line</strong> to the FlexIPTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="What people ask before they subscribe" id="faq-title">
              Quick answers first. The [full FAQ](/faq/) and the [support centre](/support/) cover the rest.
            </SectionHead>
            <div className="faq-foot">
              <p>Still unsure about something?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Ask the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two long reads for first-time IPTV buyers" id="blog-title">
            In-depth, practical articles written by the FlexIPTV team. Both live on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready for your next movie night?"
        text="Pick a plan today, or [ask for a free trial](/free-trial/) and see the picture on your own TV before you decide."
        primary={{ href: '/pricing/', label: 'See FlexIPTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Request a free trial"
      />
    </>
  );
}
