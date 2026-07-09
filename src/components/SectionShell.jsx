function SectionShell({ children, className = "" }) {
  return (
    <section className={`px-5 py-12 sm:px-8 lg:py-16 ${className}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

export default SectionShell;
