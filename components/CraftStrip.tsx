const principles = [
  {
    title: "Made from scratch",
    description: "Daily doughs, broths, and sauces prepared in-house.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 12c0 4.4 3.6 8 8 8s8-3.6 8-8" />
        <path d="M6 9c1.5-2 4-3 6-3s4.5 1 6 3" />
        <path d="M12 4v4" />
      </svg>
    ),
  },
  {
    title: "Fresh, not greasy",
    description: "Bright flavors and clean oils that leave you energized.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 3c4.4 0 8 3.6 8 8" />
        <path d="M4 11c0 5 3 9 8 9s8-4 8-9" />
        <path d="M12 7v5" />
      </svg>
    ),
  },
  {
    title: "Fast, warm service",
    description: "Quick, attentive, and deeply hospitable.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 10h12" />
        <path d="M4 14h16" />
        <path d="M9 6h6" />
      </svg>
    ),
  },
];

export default function CraftStrip() {
  return (
    <section className="section-pad bg-ivory text-text-dark">
      <div className="container-shell">
        <div className="mb-10 h-px w-24 bg-gold" />
        <div className="grid gap-6 md:grid-cols-3">
          {principles.map((item) => (
            <div
              key={item.title}
              className="rounded-card border border-border-light bg-paper p-6 shadow-warm"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-border-light text-jade">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-text-dark">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-light">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
