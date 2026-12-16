/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'FlexIPTV Help: Order, Logins & TV Guide for Beginners',
    metaDescription: 'FlexIPTV help for day one: how to order the best IPTV subscription, which Xtream, M3U or MAG login you get, and how the EPG guide shows 50,000+ channels.',
    intro: 'Everything for your first day, from picking a plan to watching your first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and months on the [pricing page](/pricing/) or complete the [order form](/order/). Both open WhatsApp with your choice already typed out, so you only press send.',
          'Someone from the team answers in the chat, confirms the price and the payment route, then activates your line. This website never takes a payment itself.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U link or MAG portal',
        body: [
          'You receive one of three login types. **Xtream Codes** is a server address plus a username and password. An **M3U link** is a playlist URL that most players accept. A **MAG portal** is a web address you enter on a MAG box.',
          'Xtream Codes is normally the smoothest choice, because the app loads channel groups, the guide and the VOD library together. An M3U link is the quick fallback for desktop players such as VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'What the EPG TV guide does',
        body: [
          'EPG means electronic programme guide: the grid that lists what is on now and next for every channel. FlexIPTV includes it, and it shows up in every app able to read guide data.',
          'Give it a few minutes to fill after the first sign-in. If it stays blank, use the refresh option in the player settings, or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'FlexIPTV plays inside third-party player apps. The best one depends on your device, so the team names a player that works well on your model at the moment.',
          'Install it, then open the [guide for your device](/installation/). You can put the player on several devices; your plan decides how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the login exactly as sent. It is case-sensitive, and a space at the end triggers an error. The first sync downloads the channel list and the guide, which can take a minute or two.',
          'When it finishes, favourite the channels you watch most so they sit at the top of the list.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and a few channels you want to test. It opens WhatsApp with your answers prepared.',
          'The team sends the trial login in the chat. It costs nothing, and you pick a plan only if you like what you see. Our [plan guide](/blog/pick-the-right-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'FlexIPTV Fixes: Buffering, Login Errors & Empty Guide',
    metaDescription: 'FlexIPTV troubleshooting: fast fixes for IPTV buffering, a rejected login, a blank TV guide, one dead channel or a crashing app, backed by 24/7 support.',
    intro: 'Fast fixes for the issues we see most often. If none of them helps, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels stall or buffer',
        body: [
          'Restart the device and the router, then swap Wi-Fi for a network cable. Pause large downloads, game updates and other streams in the house.',
          'Also make sure you are inside your plan’s screen count, because a phone or second TV left playing still counts. The [buffering guide](/blog/stop-iptv-buffering/) covers every check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'My login is refused',
        body: [
          'Retype the details by hand. Look out for capital letters, a zero against the letter O, and a missing “http://” or port number in the server address.',
          'If the error remains, send the [team](/contact/) a photo of the screen. We can check your line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is blank',
        body: [
          'Guide data can take a few minutes to arrive after your first sign-in. Open the player settings, look for “Refresh EPG” or “Update guide” and run it one time.',
          'Some apps only load the guide with an Xtream Codes login. If you use an M3U link, ask whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'A single channel will not play',
        body: [
          'Open two or three other channels. If they play, the fault is with that single channel, so send us its exact name and group.',
          'If nothing plays at all, restart the app and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player app keeps quitting',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual reason.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and your account',
    seoTitle: 'FlexIPTV Billing: Renewals, Extra Screens & Refund Help',
    metaDescription: 'FlexIPTV billing help for the best IPTV subscription value: how renewals, extra screens and the 5-day refund window work. Plans from $35, no auto-renewal.',
    intro: 'Renewals, upgrades, refunds and how to keep your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew on their own, because this website stores no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Send your current plan to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault stops playback and support cannot solve it within 5 days of purchase, you may ask for a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Protecting your login',
        body: [
          'Your login is meant for your own household. Do not post it online or pass it around: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
