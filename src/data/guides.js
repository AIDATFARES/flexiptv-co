import { devices } from './devices';

/**
 * Install guides, one per supported device.
 * Steps stay app-neutral: the FlexIPTV team says which login type fits
 * (Xtream Codes, M3U playlist or MAG portal) and which player runs best on
 * the customer's hardware right now.
 */

const loginStep = {
  title: 'Type in your FlexIPTV details',
  body: 'Use the [login type](/support/getting-started/#login-types) from your WhatsApp chat: Xtream Codes (server address, username, password) or an M3U link. Enter each value by hand. Logins are case-sensitive, and a stray space after the password is the number one cause of a “login failed” message.',
};

const firstLoadStep = {
  title: 'Wait for the first load, then star your favourites',
  body: 'The first sign-in pulls the channel list and the TV guide, which can take a minute or two. Once it is done, open a group, play a channel and favourite the ones you will watch every day.',
};

const sharedRequirements = [
  'An active FlexIPTV plan or free trial, and the login the team sent you on WhatsApp',
  'A stable internet line (on a TV, a network cable is steadier than Wi-Fi)',
  'Some spare storage for a player app',
];

const sharedFixes = [
  {
    q: 'The app rejects my login',
    a: 'Type the details rather than pasting them. Watch for capital letters and for a zero mistaken for the letter O, and check that the server address begins with “http://” and ends with its port number. Still stuck? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or stutter',
    a: 'Restart the device and the router, use a cable where possible and pause big downloads on the same network. Also confirm you stay within the screen count of [your plan](/pricing/). The [buffering guide](/blog/stop-iptv-buffering/) walks through every step.',
  },
  {
    q: 'The TV guide stays empty',
    a: 'Guide data can land a few minutes after the first sign-in. If nothing appears, look for “Refresh EPG” or “Update guide” in the app settings, or read the [troubleshooting page](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick makes nearly any TV with an HDMI port a FlexIPTV screen. You download one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-types) once, and the channel list is waiting every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV with an Amazon account signed in'],
    steps: [
      { title: 'Use Find, then Search', body: 'On the Fire TV home screen, move to Find and open Search. Alternatively, hold the microphone button on the remote and say the player’s name.' },
      { title: 'Get the player', body: 'Open its page, press Get or Download and wait until the button turns into Open. Not sure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or quits on its own', a: 'Open Settings → Applications → Manage Installed Applications, pick the player, then Clear cache and Force stop. Restart the stick via Settings → My Fire TV → Restart. A stick that is nearly full is the usual culprit, so remove apps you never use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield install players straight from Google Play. After you sign in, FlexIPTV feels like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device with a Google account signed in'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV, open the Apps tab and select Search for apps. On older Android TV models, start the Google Play Store from the apps row.' },
      { title: 'Install your player', body: 'Search for the player our team suggested (see [getting started](/support/getting-started/#choosing-a-player)), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its opening screen', a: 'Go to Settings → Apps, choose the player and clear its cache and data. Restart through Settings → System → Restart and sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and offer a store full of IPTV players. Some apps take your FlexIPTV login on the TV itself; others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow almost the same route.',
    requirements: ['A Samsung Smart TV (Tizen) connected to the internet, with a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the magnifier to search for the player our team named.' },
      { title: 'Install, then launch', body: 'Choose Install, then Open. If the app displays a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or PC, enter the code and add your FlexIPTV M3U link or Xtream details. Other apps let you sign in on the TV. You can also send the code to the [FlexIPTV team](/contact/) and we will check it with you.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'Store catalogues vary by country and model year. Ask us for another app that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as a simple workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and fetch apps from the LG Content Store. Install a player there and FlexIPTV streams on the TV with no extra box. The steps are close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) with a working internet connection'],
    steps: [
      { title: 'Enter the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models label simply Apps.' },
      { title: 'Install the player', body: 'Search for the player we suggested, select Install and launch it from the home bar once it is ready.' },
      { title: 'Register the TV or sign in', body: 'If the app shows a MAC address or device key, register it on the player’s website together with your FlexIPTV playlist. If it does not, type the login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture settings and use a network cable if you can. The [buffering guide](/blog/stop-iptv-buffering/) explains why wired is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, FlexIPTV runs inside an App Store player that you steer with the Siri Remote, a very tidy living-room setup. Guides for other devices live in the [install hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current version of tvOS'],
    steps: [
      { title: 'Go to the App Store', body: 'From the home screen, open the App Store and choose Search.' },
      { title: 'Download the player', body: 'Look up the player we recommended, press Get and open it when the download completes.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and select Restart, or use Settings → System → Restart. If that does not help, delete and reinstall the app, and [let us know](/contact/) if it keeps happening.' },
    ],
  },
  mag: {
    intro:
      'MAG boxes need no app. They load FlexIPTV from a portal that identifies the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#login-types) for you to type into the settings.',
    requirements: ['A MAG box wired to your TV and the internet', 'The MAC address printed on the sticker under the box (it usually starts with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the sticker to FlexIPTV [on WhatsApp](/contact/). We attach it to your plan and reply with your portal URL.' },
      { title: 'Find the portal settings', body: 'On the box, open Settings → System settings → Servers → Portals.' },
      { title: 'Add the portal', body: 'Call Portal 1 “FlexIPTV”, type the portal URL exactly as we sent it and press OK to save.' },
      { title: 'Restart the box', body: 'Select Restart portal, or unplug the box for ten seconds. The FlexIPTV channel list loads as it boots.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” shows at start-up', a: 'Compare the MAC address you sent with the sticker, character by character, look for typos in the portal URL and restart. The [login types article](/support/getting-started/#login-types) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, FlexIPTV follows you on iPhone and iPad: to the kitchen, the garden or a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad running a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Centre and pick Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Go to Settings → Mobile Data (Cellular) and let the player use data. Live TV eats a lot of it, and the [buffering guide](/blog/stop-iptv-buffering/) has tips to use less.' },
    ],
  },
  android: {
    intro: 'Google Play is full of IPTV players for Android phones and tablets, so FlexIPTV can go anywhere you have a [steady connection](/blog/stop-iptv-buffering/).',
    requirements: ['An Android phone or tablet that has Google Play'],
    steps: [
      { title: 'Get a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel plays to push it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen goes dark', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can run a dedicated IPTV player from the Microsoft Store or load the playlist into a media player such as VLC. The [Mac guide](/installation/mac/) follows nearly the same steps.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, go to Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays a single channel only', a: 'Open View → Playlist (Ctrl + L) to list every channel and jump between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch FlexIPTV in a native Mac App Store player or open the playlist in VLC, much like on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac running a recent macOS'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your FlexIPTV login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window → Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS refuses to open the app', a: 'Apps from outside the App Store may need approval in System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if in doubt.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `Installing IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player works best on ${d.short}?`,
          a: 'Player apps change often, so the [FlexIPTV team](/contact/) names one that runs well on your exact model today. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Is ${d.short} covered by the same plan as my other devices?`,
          a: 'Yes. Install the player on every device you own. How many can stream at once depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
