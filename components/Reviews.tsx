import LanternGlow from "@/components/LanternGlow";

const quotes = [
  {
    quote:
      "The kind of spot you tuck into for a quiet dinner and leave feeling like the night slowed down.",
    name: "R. Liu",
    featured: true,
  },
  {
    quote: "Silky noodles, balanced heat, and the warmest service in the neighborhood.",
    name: "M. Rivera",
  },
  {
    quote: "Every dish feels carefully made. Nothing heavy, everything comforting.",
    name: "J. Patel",
  },
];

export default function Reviews() {
  return (
    <section className="section-pad bg-charcoal text-text-light">
      <div className="container-shell">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-dark">Reviews</p>
        <h2 className="mt-3 text-3xl font-serif font-semibold md:text-4xl">A neighborhood favorite</h2>
        <div className="mt-10 space-y-8">
          {quotes.map((item, index) => (
            <div
              key={item.quote}
              className={`relative max-w-2xl border-t border-border-dark pt-6 ${
                index % 2 === 1 ? "ml-auto text-right" : ""
              }`}
            >
              {item.featured ? <LanternGlow className="opacity-40" /> : null}
              <p className="relative z-10 text-4xl text-muted-dark">“</p>
              <p className="relative z-10 mt-2 text-sm leading-relaxed text-text-light">
                {item.quote}
              </p>
              <p className="relative z-10 mt-4 text-xs uppercase tracking-[0.3em] text-muted-dark">
                {item.name} · Local Guide
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
