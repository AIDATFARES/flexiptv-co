export const faqCategories = [
  {
    id: 'basics',
    title: 'About FlexIPTV',
    items: [
      { q: 'What exactly is FlexIPTV?', a: 'FlexIPTV is an IPTV subscription. In place of a cable box or a dish, television reaches you through your internet line and plays in a player app on your Smart TV, stick, phone or computer. One login opens 50,000+ live channels and 200,000+ VOD movies and series, and every device has its own [install guide](/installation/).' },
      { q: 'Should I type FlexIPTV or Flex IPTV?', a: 'Either one finds us. The brand is spelled FlexIPTV, but plenty of people search for Flex IPTV, Flexiptv or Flex TV, and all of them end up on this website.' },
      { q: 'What does every plan include?', a: 'Each plan unlocks the whole line-up: 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and an EPG TV guide. Plans differ only in length and in how many screens can play together. The [channels page](/channels/) has the detail.' },
      { q: 'Do I need a dish, an aerial or a cable box?', a: 'None of them. You need internet, a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Can I try it before paying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can judge the picture on your own TV and connection first.' },
      { q: 'Where is FlexIPTV meant to be used?', a: 'It is built for homes in the USA, Canada and Europe, and its channel list gathers TV from all over the world. Living somewhere else? [Ask the team](/contact/) first and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans, length and screens',
    items: [
      { q: 'How long are the plans?', a: 'You choose 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) shows every full price and what it works out to per month.' },
      { q: 'What is a screen?', a: 'A screen is any device that is playing at that moment. Install the app on as many devices as you want; your plan only limits how many play together.' },
      { q: 'Is a 2-screen plan cheaper than two separate plans?', a: 'Yes. A 2-screen plan costs 10% less than two 1-screen plans of the same length.' },
      { q: 'Can I add a screen or extend later?', a: 'In most cases, yes. [Contact us](/contact/) with your current plan and the team will explain how to add a screen or extend it.' },
      { q: 'Does my plan renew automatically?', a: 'No. We hold no card details on this website, so nothing renews by itself. You decide when to renew, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and player apps',
    items: [
      { q: 'What can I watch FlexIPTV on?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) lists them all.' },
      { q: 'Which player app should I install?', a: 'That depends on your device. When you order, the team recommends a player that runs well on your model right now. The [login types article](/support/getting-started/#login-types) explains what each kind of app needs.' },
      { q: 'Does it work when I travel?', a: 'Yes. The login works on any internet connection, at home or abroad, as long as you stay inside your plan’s screen count.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and sign-in',
    items: [
      { q: 'How does my login reach me?', a: 'Once your order is confirmed, the team posts your Xtream Codes details, M3U link or MAG portal address in the WhatsApp chat.' },
      { q: 'Is the setup hard?', a: 'Not at all. Install a player, type in the login and wait for the first load. Each [install guide](/installation/) takes a few minutes, and the team can talk you through it live.' },
      { q: 'Is there a TV guide?', a: 'Yes. The EPG is included and appears in apps that support it, showing what is on now and next. The [EPG help article](/support/getting-started/#epg-guide) explains how it loads.' },
    ],
  },
  {
    id: 'payment',
    title: 'Paying and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and activates your line in WhatsApp. The website itself never takes payment.' },
      { q: 'What if it just does not work for me?', a: 'If a technical problem stops you watching and our team cannot fix it within 5 days of purchase, you can ask for a refund. The [refund policy](/refund-policy/) has the details.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'What internet speed do I need?', a: 'Count on roughly 10 Mbps for each Full HD stream and 25 Mbps or more for each 4K stream. A network cable beats Wi-Fi. The [buffering guide](/blog/stop-iptv-buffering/) walks through each check in order.' },
      { q: 'One channel will not load. What now?', a: 'Open two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More fixes sit on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'Whenever you like. People answer WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial truly free?', a: 'Yes. You give no card details and pay nothing. The team sends your test access on WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'Try live channels, the TV guide and the picture on your own device and internet line. List the channels you care about in the form, and see our [plan-choosing guide](/blog/pick-the-right-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is charged. If you liked it, pick a [plan](/pricing/) and the team turns it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Choose “MAG portal” in the form and send the MAC address from the label under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit cost me?', a: 'One credit pays for one month of service on one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets my client prices?', a: 'You do. Charge what your market accepts, and use the [profit calculator](/reseller/#calculator) for a quick margin estimate.' },
  { q: 'How do I receive my panel?', a: 'Pick a credit pack and send the request on WhatsApp. When payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I look at the panel first?', a: 'Yes. Ask for a demo on WhatsApp and the team shows you how lines are created and renewed.' },
  { q: 'Who looks after my customers?', a: 'You are the first contact for your clients. FlexIPTV supports you, the reseller, on WhatsApp around the clock, and your clients can use the public [install guides](/installation/).' },
];
