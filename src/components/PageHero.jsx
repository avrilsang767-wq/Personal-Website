function PageHero({ eyebrow, title, description }) {
  return (
    <section className="border-b border-mist bg-porcelain pt-28">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight text-navy sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-3xl text-lg leading-8 text-steel">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}

export default PageHero;
