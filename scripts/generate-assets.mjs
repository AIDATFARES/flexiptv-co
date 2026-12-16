/**
 * Builds the FlexIPTV brand files (run with: npm run assets).
 * Mark: a bone-white F whose middle bar ends in a play triangle, on a terracotta tile.
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const C = { ink: '#161a12', panel: '#242a1e', panel2: '#2b3224', line: '#3a432f', gold: '#d8663c', blue: '#e6d8a8', text: '#eee9dc', muted: '#a9a592' };
const FONT = 'Sora, Segoe UI, Arial, sans-serif';

const markInner = () => `
  <rect width="64" height="64" rx="12" fill="${C.gold}"/>
  <path d="M17 13h30v9H27v6h12v9H27v14h-10z" fill="${C.ink}"/>
  <path d="M40 36l10 6-10 6z" fill="${C.text}"/>`;

const markSvg = (size = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">${markInner()}</svg>`;

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="64" viewBox="0 0 220 64">
  <g>${markInner('lg')}</g>
  <text x="76" y="43" font-family="${FONT}" font-size="30" font-weight="700" fill="${C.text}">Flex</text>
  <rect x="140" y="18" width="70" height="30" rx="7" fill="${C.gold}"/>
  <text x="175" y="40" text-anchor="middle" font-family="${FONT}" font-size="20" font-weight="700" fill="${C.ink}">IPTV</text>
</svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const esc = (t) => t.replace(/&/g, '&amp;');

/** Simple flat cover: title on navy with a gold bar and a few soft shapes. */
function coverSvg(w, h, kicker, lines) {
  const tspans = lines.map((l, i) => `<tspan x="70" dy="${i === 0 ? 0 : 66}">${esc(l)}</tspan>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${C.ink}"/>
  <rect x="${w - 330}" y="${h/2 - 130}" width="230" height="260" rx="16" fill="${C.panel2}"/>
  <path d="M${w - 250} ${h / 2 - 40}l86 50-86 50z" fill="${C.blue}"/>
  <rect x="70" y="${h / 2 - 150}" width="64" height="8" rx="4" fill="${C.gold}"/>
  <text x="70" y="${h / 2 - 100}" font-family="${FONT}" font-size="26" font-weight="600" fill="${C.gold}" letter-spacing="2">${esc(kicker)}</text>
  <text x="70" y="${h / 2 - 20}" font-family="${FONT}" font-size="60" font-weight="700" fill="${C.text}">${tspans}</text>
  <text x="70" y="${h - 60}" font-family="${FONT}" font-size="28" font-weight="600" fill="${C.muted}">FlexIPTV</text>
</svg>`;
}

/** Simple figure: labelled bars/steps. */
function figureSvg(title, rows) {
  const w = 1200, h = 140 + rows.length * 92;
  const items = rows.map((r, i) => {
    const y = 120 + i * 92;
    return `<rect x="60" y="${y}" width="1080" height="72" rx="12" fill="${C.panel2}"/>
    <rect x="60" y="${y}" width="12" height="72" rx="6" fill="${C.gold}"/>
    <text x="96" y="${y + 33}" font-family="${FONT}" font-size="25" font-weight="600" fill="${C.text}">${esc(r[0])}</text>
    <text x="96" y="${y + 58}" font-family="${FONT}" font-size="20" fill="${C.muted}">${esc(r[1])}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" rx="18" fill="${C.ink}"/>
  <text x="60" y="70" font-family="${FONT}" font-size="32" font-weight="700" fill="${C.gold}">${esc(title)}</text>
  ${items}
</svg>`;
}

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();

async function main() {
  await mkdir(out('public/brand'), { recursive: true });
  await mkdir(out('public/og'), { recursive: true });
  await mkdir(out('public/images/blog'), { recursive: true });

  await writeFile(out('public/brand/flexiptv-mark.svg'), markSvg());
  await writeFile(out('public/brand/flexiptv-logo.svg'), logoSvg);
  await writeFile(out('src/app/icon.svg'), markSvg());
  await writeFile(out('src/app/apple-icon.png'), await png(markSvg(), 180));
  await writeFile(out('public/brand/flexiptv-icon-192.png'), await png(markSvg(), 192));
  await writeFile(out('public/brand/flexiptv-icon-512.png'), await png(markSvg(), 512));
  await writeFile(out('src/app/favicon.ico'), pngToIco([{ size: 32, buf: await png(markSvg(), 32) }, { size: 48, buf: await png(markSvg(), 48) }]));

  const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="${C.ink}"/>
    <rect x="820" y="140" width="300" height="350" rx="20" fill="${C.panel2}"/><path d="M910 260l130 70-130 70z" fill="${C.blue}"/>
    <g transform="translate(80 90) scale(1.6)">${markInner('og')}</g>
    <text x="80" y="300" font-family="${FONT}" font-size="86" font-weight="700" fill="${C.text}">FlexIPTV</text>
    <text x="80" y="372" font-family="${FONT}" font-size="40" font-weight="600" fill="${C.gold}">A calmer way to watch IPTV</text>
    <text x="80" y="440" font-family="${FONT}" font-size="30" fill="${C.muted}">50,000+ channels · 200,000+ VOD · 4K · free trial</text>
    <rect x="80" y="490" width="190" height="52" rx="26" fill="${C.gold}"/>
    <text x="175" y="525" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" fill="${C.ink}">flexiptv.co</text>
  </svg>`;
  await sharp(Buffer.from(og)).png().toFile(out('public/og/flexiptv-share.png'));

  const webp = (svg, file) => sharp(Buffer.from(svg)).webp({ quality: 92 }).toFile(out('public/images/blog', file));
  await webp(coverSvg(1200, 800, 'IPTV PLAN GUIDE', ['How to choose an', 'IPTV plan']), 'flex-cover-choose-plan.webp');
  await webp(coverSvg(1200, 800, 'FIX GUIDE', ['Stop IPTV', 'buffering']), 'flex-cover-fix-buffering.webp');
  await webp(figureSvg('Screens and who uses them', [
    ['1 screen', 'One person, one TV or phone playing at a time'],
    ['2 screens', 'Two rooms, or a couple, at 10% less than two singles'],
    ['3 screens', 'A full house: living room, bedroom and a tablet'],
  ]), 'flex-fig-screens.webp');
  await webp(figureSvg('Where buffering comes from', [
    ['1. The line', 'Speed that dips at peak time, or Wi-Fi that is too far away'],
    ['2. The device', 'A full stick, an old box or an app that needs a restart'],
    ['3. The stream', 'One channel with a fault, which a restart will not fix'],
  ]), 'flex-fig-buffering.webp');
  console.log('assets done');
}
main();
