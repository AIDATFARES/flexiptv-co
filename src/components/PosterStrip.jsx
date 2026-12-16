import Image from 'next/image';

const titles = [
  'Crime spin-off series poster', 'Horror sequel poster', 'Fantasy throne series poster', 'Western drama poster',
  'Christmas action comedy poster', 'Period adventure poster', 'Superhero villain film poster', 'Post-apocalypse series poster',
  'Revenge thriller poster', 'Animated robot film poster', 'Surgical horror poster', 'Wild Robot animated film poster',
  'Spy comedy poster', 'Nordic crime drama poster', 'Ice cream horror poster', 'Political thriller poster',
  'Ranger drama poster', 'Police action series poster', 'Lanterns series poster', 'Mutiny action film poster',
];

const posters = titles.map((t, i) => ({ src: `/images/posters/fx-p${String(i + 1).padStart(2, '0')}.webp`, alt: t }));

/** Small horizontal auto-scrolling strip of movie and series posters (pauses on hover, static row under reduced motion). */
export default function PosterStrip() {
  const row = (dup) =>
    posters.map((p, i) => (
      <li key={`${dup ? 'd' : 'n'}-${i}`} className="posters__item" aria-hidden={dup ? 'true' : undefined}>
        <Image src={p.src} alt={dup ? '' : p.alt} width={360} height={540} sizes="150px" loading="lazy" unoptimized />
      </li>
    ));
  return (
    <div className="posters" role="group" aria-label="Movie and series posters">
      <ul className="posters__track">
        {row(false)}
        {row(true)}
      </ul>
    </div>
  );
}
