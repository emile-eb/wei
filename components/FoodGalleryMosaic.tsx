import { foodGalleryImages } from "@/lib/foodGallery";

export default function FoodGalleryMosaic() {
  const [featured, one, two, three, four, wide] = foodGalleryImages;

  return (
    <section className="section-pad bg-ink text-text-light">
      <div className="container-shell">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-dark">From the kitchen</p>
          <h2 className="mt-3 text-3xl font-serif font-semibold md:text-4xl">Handmade favorites</h2>
          <p className="mt-4 text-sm text-muted-dark md:text-base">
            Hand-pulled noodles, dumplings, and classics made with care. Clean flavors, warm service,
            and dishes worth coming back for.
          </p>
          <p className="mt-3 text-xs uppercase tracking-[0.25em] text-muted-dark">
            Seasonal specials rotate. Ask what&apos;s best tonight.
          </p>
          <div className="mt-6 h-px w-full bg-gold/30" />
        </div>

        <div className="mt-10 grid grid-cols-12 gap-5">
          <figure className="col-span-12 lg:col-span-7 lg:row-span-2">
            <div className="overflow-hidden rounded-[12px] border border-border-dark">
              <img
                src={featured.src}
                alt={featured.alt}
                className="h-full w-full object-cover transition duration-200 ease-smooth hover:scale-[1.01] hover:opacity-95"
              />
            </div>
            <figcaption className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-dark">
              {featured.label}
            </figcaption>
          </figure>

          <div className="col-span-12 grid grid-cols-2 gap-4 lg:col-span-5">
            {[one, two, three, four].map((item) => (
              <div key={item.src} className="overflow-hidden rounded-[12px] border border-border-dark">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover transition duration-200 ease-smooth hover:scale-[1.01] hover:opacity-95"
                />
              </div>
            ))}
          </div>

          <figure className="col-span-12">
            <div className="overflow-hidden rounded-[12px] border border-border-dark">
              <img
                src={wide.src}
                alt={wide.alt}
                className="h-full w-full object-cover transition duration-200 ease-smooth hover:scale-[1.01] hover:opacity-95"
              />
            </div>
            <figcaption className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-dark">
              {wide.label}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
