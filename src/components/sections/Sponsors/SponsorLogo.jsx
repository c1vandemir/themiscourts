const sizes = {
  main: 'h-40 w-full px-8 text-2xl',
  gold: 'h-32 px-10 text-2xl',
  silver: 'h-24 w-56 px-6 text-lg',
  bronze: 'h-20 w-48 px-5 text-base',
};

/** Logo görseli yoksa sponsor adını zarif bir wordmark olarak gösterir. */
export default function SponsorLogo({ name, logo, url, tier }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      className={`grid shrink-0 place-items-center rounded-2xl border border-line bg-card transition hover:-translate-y-1 hover:border-ink/60 hover:shadow-lg ${sizes[tier]}`}
    >
      {logo ? (
        <img src={logo} alt={name} className={`${tier === 'main' ? 'max-h-24' : 'max-h-16'} max-w-[80%] object-contain`} loading="lazy" draggable="false" />
      ) : (
        <span className="text-center font-display font-semibold text-ink">{name}</span>
      )}
    </a>
  );
}
