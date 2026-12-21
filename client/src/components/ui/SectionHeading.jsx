function SectionHeading({
  badge,
  title,
  description,
  center = true,
}) {
  return (
    <div
      className={`max-w-3xl ${
        center ? "mx-auto text-center" : ""
      }`}
    >
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-violet-400">
        {badge}
      </p>

      <h2 className="mt-4 text-4xl font-black text-white md:text-5xl">
        {title}
      </h2>

      <p className="mt-6 text-lg leading-8 text-zinc-400">
        {description}
      </p>
    </div>
  );
}

export default SectionHeading;