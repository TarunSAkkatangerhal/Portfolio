export function SectionHeading({
  label,
  title,
  eyebrow,
  description
}: {
  label: string;
  title: string;
  eyebrow: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl">
      <div className="section-label">{label}</div>
      <p className="mt-5 text-sm uppercase tracking-[0.34em] text-dim">{eyebrow}</p>
      <h2 className="headline mt-4 text-4xl font-semibold leading-tight text-text sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 max-w-2xl text-base leading-7 text-dim sm:text-lg">
        {description}
      </p>
    </div>
  );
}
