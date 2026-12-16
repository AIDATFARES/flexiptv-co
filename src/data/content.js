/** Marketing content blocks. Every claim in this file must stay accurate for FlexIPTV. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from every league', text: 'Domestic leagues, European cup nights and international breaks. Kick-off times appear in the guide well before the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NHL, NBA, MLB and NFL games', text: 'Sports networks plus one channel per game, so a single fixture stands out on a night with a dozen on.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Grand prix weekends, boxing cards and MMA events have their own groups, easy to open when they go live.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A deep film library', text: 'New releases, classics and genre shelves inside a 200,000+ title VOD library, each with a poster and a short plot.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series, season by season', text: 'Choose a show, choose a season, press play. Begin at episode one or carry on from where you stopped.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A dedicated 4K shelf', text: 'Ultra HD channels and titles sit together, with Full HD versions nearby for slower lines or older TVs.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'National and international news channels on all day, from the morning bulletin to breaking coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Big networks and their regional stations, listed city by city with the current show and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, food and music', text: 'Travel, cooking, nature, reality and music channels for the evenings without a big game.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for kids', text: 'Cartoon and children’s channels gather in one group, and most player apps can hide the adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family movie night', text: 'Animated features and family-friendly films in the on-demand library, ready for a Sunday on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV from wherever you are from', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy for homes that watch in two languages.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Want to test first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Send us a WhatsApp message', text: 'The button opens a message that is already written. When the payment is agreed, your [Xtream, M3U or MAG login](/support/getting-started/#login-types) arrives in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install a player and watch', text: 'Follow the [guide for your device](/installation/), type in the login and the channel list loads. If something blocks you, the team is online.', href: '/installation/', cta: 'Browse the guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots (D:/iptv img/tv): app title bar cropped, upscaled
 * to 1920px wide and served without re-compression. Captions describe only
 * what is visible; the channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'fx-netflix-4k-series': [1920, 952], 'fx-anime-library': [1920, 951], 'fx-disney-series': [1920, 951],
  'fx-college-football-live': [1920, 951], 'fx-nba-summer-league': [1920, 946], 'fx-mlb-at-bat': [1920, 946],
  'fx-general-news-hour': [1920, 947], 'fx-world-news-live': [1920, 950], 'fx-sports-studio-talk': [1920, 946],
  'fx-f1-paddock': [1920, 946], 'fx-ucl-replay-night': [1920, 952], 'fx-ucl-replay-day': [1920, 950],
  'fx-hbo-drama': [1920, 918], 'fx-abc-morning-show': [1920, 980], 'fx-cbs-saturday-feature': [1920, 971],
  'fx-tsn-hockey': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'hockey', cat: 'sport', tag: 'Hockey', image: S('fx-tsn-hockey'), title: 'Live hockey, schedule underneath', text: 'An NHL game in the preview window, a sports channel list beside it and the evening programme strip below.' },
  { id: 'series-4k', cat: 'vod', tag: '4K series', image: S('fx-netflix-4k-series'), title: 'A 4K series category', text: 'Poster tiles with year and rating for an Ultra HD series group, next to a long column of other series categories.' },
  { id: 'morning', cat: 'live', tag: 'Networks', image: S('fx-abc-morning-show'), title: 'Local stations of a major network', text: 'Regional stations listed by city, a morning show on air and the timeline guide showing the next programmes.' },
  { id: 'gridiron', cat: 'sport', tag: 'Football', image: S('fx-college-football-live'), title: 'College football on a Saturday', text: 'One live game on a sports network while the rest of the group lists the other matchups and their start times.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('fx-anime-library'), title: 'An anime shelf in poster form', text: 'Long-running series and fresh seasons side by side, every tile showing a rating and a release year.' },
  { id: 'replay-night', cat: 'sport', tag: 'Soccer', image: S('fx-ucl-replay-night'), title: 'A European club football replay', text: 'A replay channel with the match clock and the score in the corner of the picture.' },
  { id: 'drama', cat: 'live', tag: 'Premium', image: S('fx-hbo-drama'), title: 'A premium drama channel', text: 'A period drama in the preview window, with the other channels of the premium group listed next to it.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('fx-mlb-at-bat'), title: 'A channel for every ball game', text: 'Baseball channels named by team and first pitch, with a batter at the plate in the live window.' },
  { id: 'family-series', cat: 'vod', tag: 'Family', image: S('fx-disney-series'), title: 'Animated and family series', text: 'A family category ordered by the date titles were added, cartoon and live-action artwork across the grid.' },
  { id: 'paddock', cat: 'sport', tag: 'Motorsport', image: S('fx-f1-paddock'), title: 'A race weekend in the paddock', text: 'A motorsport group with channels in several languages, showing a paddock interview before the race.' },
  { id: 'bulletin', cat: 'live', tag: 'News', image: S('fx-general-news-hour'), title: 'General channels at news time', text: 'A group of general-entertainment channels, each showing its current programme, with an evening bulletin playing.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('fx-nba-summer-league'), title: 'Basketball, one game per channel', text: 'Separate channels for each game, and the player showing the closing minutes of a summer-league match.' },
  { id: 'world-news', cat: 'live', tag: 'World news', image: S('fx-world-news-live'), title: 'Non-stop world news', text: 'A news category where every channel lists its current show beside the live picture.' },
  { id: 'replay-day', cat: 'sport', tag: 'Soccer', image: S('fx-ucl-replay-day'), title: 'A full match replayed by day', text: 'Another club-football replay channel, this time mid-match with the scoreline across the top.' },
  { id: 'feature', cat: 'live', tag: 'Local TV', image: S('fx-cbs-saturday-feature'), title: 'A weekend story on local TV', text: 'A regional station airing a Saturday feature from a country store, with the next shows queued in the guide.' },
  { id: 'studio', cat: 'sport', tag: 'Sports TV', image: S('fx-sports-studio-talk'), title: 'A numbered sports package', text: 'Premium sports channels listed one by one, with a studio analysis show running in the player.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Pictures up to 4K', text: 'Many channels and titles stream in 4K Ultra HD and the rest in Full HD. What you see also depends on your device and [your internet line](/blog/stop-iptv-buffering/).' },
  { icon: 'epg', title: 'A real TV guide', text: 'The [EPG guide](/support/getting-started/#epg-guide) loads in supported apps, so you read tonight’s schedule instead of flicking through channels.' },
  { icon: 'devices', title: 'Plays on gear you own', text: 'Add a player app to a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three ways to sign in', text: 'Xtream Codes, an M3U link or a MAG portal. The [login types article](/support/getting-started/#login-types) tells you which suits which app.' },
  { icon: 'grid', title: 'Neat channel groups', text: 'Sport, news, films, kids and world TV are sorted by type and country, so the [channel line-up](/channels/) stays easy to browse.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Install the app on as many devices as you like. The [screens in your plan](/pricing/) set how many play at the same moment.' },
  { icon: 'chat', title: 'Humans on WhatsApp', text: 'Write to the [support team](/support/) at any hour. A real person looks at your setup and replies with a fix.' },
  { icon: 'gift', title: 'Test before you pay', text: 'Ask for a [free trial](/free-trial/) and see how the picture holds up on your own TV and connection first.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Test it for free', text: 'A [free trial](/free-trial/) lets you try FlexIPTV on your own screen before you spend anything.' },
  { icon: 'plans', title: 'Prices you can read', text: '[Every plan](/pricing/) shows its length, its screens and its monthly cost. No contract and no hidden add-ons.' },
  { icon: 'shield', title: '5 days to report a fault', text: 'If a technical fault blocks playback and support cannot fix it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Made for 3 regions', text: 'Designed for viewers in the USA, Canada and Europe, with channels gathered from every part of the world.' },
];
