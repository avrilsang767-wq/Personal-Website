function Timeline({ items }) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-0 h-full w-px bg-mist sm:left-1/2" />
      <div className="grid gap-8">
        {items.map((item, index) => (
          <div
            key={`${item.title}-${item.time}`}
            className={`relative grid gap-5 sm:grid-cols-2 ${
              index % 2 === 0 ? "" : "sm:[&>*:first-child]:col-start-2"
            }`}
          >
            <span className="absolute left-4 top-2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-porcelain bg-gold sm:left-1/2" />
            <article className="ml-10 border border-mist bg-porcelain p-6 shadow-sm transition hover:-translate-y-1 hover:bg-white hover:shadow-soft sm:ml-0">
              <p className="text-sm font-semibold text-gold">{item.time}</p>
              <h2 className="mt-3 text-xl font-bold text-navy">{item.title}</h2>
              <p className="mt-3 leading-7 text-steel">{item.detail}</p>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Timeline;
