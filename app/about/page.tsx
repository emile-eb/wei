export default function AboutPage() {
  return (
    <main className="bg-ink text-text-light">
      <section className="section-pad">
        <div className="container-shell grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-dark">About</p>
            <h1 className="mt-3 text-4xl font-semibold md:text-5xl">
              A Brooklyn dining room built on warmth.
            </h1>
            <p className="mt-6 text-sm text-muted-dark md:text-base">
              Wei's is a Fort Greene staple for handmade noodles, delicate dumplings, and slow-braised
              comfort dishes. We focus on craft, calm hospitality, and the small details that turn a
              weeknight into a ritual.
            </p>
            <p className="mt-4 text-sm text-muted-dark md:text-base">
              The space is intimate by design: green booths, lantern glow, and the soft clink of
              tea cups. Come for a casual dinner, stay for the gentle pace.
            </p>
          </div>
          <div className="overflow-hidden rounded-card border border-border-dark">
            <img
              src="https://placehold.co/1000x1200?text=Gallery"
              alt="Interior vignette with warm lighting"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
