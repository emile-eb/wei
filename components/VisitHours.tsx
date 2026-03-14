export default function VisitHours() {
  return (
    <section id="visit" className="section-pad bg-ink text-text-light">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-dark">Visit</p>
          <h2 className="mt-3 text-3xl font-serif font-semibold md:text-4xl">Find your table tonight</h2>
          <p className="mt-5 text-sm text-muted-dark md:text-base">
            318 Dekalb Ave, Fort Greene, Brooklyn
          </p>
          <p className="mt-2 text-sm text-muted-dark">(718) 555-0198</p>
          <div className="mt-6 space-y-2 text-sm text-text-light">
            <p>Sun–Thu: 4:30pm–10:00pm</p>
            <p>Fri–Sat: 4:30pm–11:00pm</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="badge border-border-dark text-muted-dark">BYOB</span>
            <span className="badge border-border-dark text-muted-dark">Counter & booth seating</span>
          </div>
          <div className="mt-8">
            <a
              href="#contact"
              className="text-sm text-text-light underline decoration-border-dark underline-offset-4 hover:decoration-lantern"
            >
              Book a Table
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-card border border-border-dark">
          <img
            src="https://placehold.co/1200x900?text=Map"
            alt="Map placeholder showing restaurant location"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
