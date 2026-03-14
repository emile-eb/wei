const notes = [
  {
    title: "Made from scratch noodles",
    description: "Hand-pulled and finished to order.",
  },
  {
    title: "Dumplings done right",
    description: "Balanced fillings, delicate wrappers.",
  },
  {
    title: "Fresh, never heavy",
    description: "Clean flavors, not greasy.",
  },
  {
    title: "Warm service",
    description: "Fast, friendly, and personal.",
  },
];

export default function KitchenNotes() {
  return (
    <section className="section-pad bg-ivory text-text-dark">
      <div className="container-shell">
        <div className="mb-8 h-px w-full bg-gold/40" />
        <div className="grid gap-10 md:grid-cols-[0.35fr_0.65fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-light">From the kitchen</p>
            <h2 className="mt-3 text-3xl font-serif font-semibold md:text-4xl">Kitchen Notes</h2>
          </div>
          <div className="space-y-5">
            {notes.map((note) => (
              <div key={note.title} className="flex gap-4 border-b border-border-light pb-5 last:border-b-0">
                <span className="mt-2 h-2 w-2 rounded-full bg-lantern" aria-hidden />
                <div>
                  <p className="text-sm font-semibold text-text-dark">{note.title}</p>
                  <p className="mt-1 text-sm text-muted-light">{note.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
