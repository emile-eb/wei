const gallery = [
  "https://placehold.co/1000x1200?text=Gallery",
  "https://placehold.co/1000x1200?text=Gallery",
  "https://placehold.co/1000x1200?text=Gallery",
];

export default function VibeGallery() {
  return (
    <section id="about" className="section-pad bg-ink text-text-light">
      <div className="container-shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-dark">The vibe</p>
          <h2 className="mt-3 text-3xl font-serif font-semibold md:text-4xl">
            Brick, lantern glow, and the hum of a neighborhood favorite.
          </h2>
          <p className="mt-5 text-sm text-muted-dark md:text-base">
            Intimate tables, green booths, and warm wood set the scene. The room stays soft and
            candlelit, with a playlist that leans mellow and a service style that feels quietly
            attentive.
          </p>
          <p className="mt-4 text-sm text-muted-dark md:text-base">
            It is a date spot and a weeknight anchor at once. Cozy, unhurried, and always welcoming.
          </p>
        </div>
        <div className="flex flex-col gap-6">
          {gallery.map((src, index) => (
            <img
              key={`${src}-${index}`}
              src={src}
              alt={
                index === 0
                  ? "Interior booths with warm lantern light"
                  : index === 1
                  ? "Lantern close-up with red glow"
                  : "Table setting with tea and small plates"
              }
              className="h-60 w-full rounded-[12px] border border-border-dark object-cover md:h-72"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
