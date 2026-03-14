import LanternGlow from "@/components/LanternGlow";

const featuredDish = {
  name: "Hand-Pulled Lo Mein",
  description:
    "Chewy noodles finished to order with brassica greens, scallion oil, and a gentle ginger soy.",
  price: "$__",
  badge: "House",
};

const favorites = [
  {
    name: "Spicy Peanut Wontons",
    description: "Silky wrappers, toasted peanut, black vinegar, and warm chili oil.",
    price: "$__",
  },
  {
    name: "Salt & Pepper Shrimp",
    description: "Crisp shell-on shrimp, citrus zest, garlic, and scallion.",
    price: "$__",
  },
  {
    name: "Spicy Tofu",
    description: "Mapo-style comfort with tender tofu, chili bean, and numbing pepper.",
    price: "$__",
  },
  {
    name: "Dan Dan Noodles",
    description: "Warm sesame, minced pork, and Sichuan peppercorn.",
    price: "$__",
  },
  {
    name: "Charred Eggplant",
    description: "Smoky glaze with ginger and scallion.",
    price: "$__",
  },
];

export default function Signatures() {
  return (
    <section id="menu" className="section-pad bg-ivory text-text-dark">
      <div className="container-shell">
        <div className="relative mb-10">
          <LanternGlow className="-z-10" />
          <p className="text-xs uppercase tracking-[0.3em] text-muted-light">Signatures</p>
          <h2 className="mt-3 text-3xl font-serif font-semibold md:text-4xl">Signature plates</h2>
          <p className="mt-4 max-w-xl text-sm text-muted-light md:text-base">
            A short list of dishes that feel like home, finished with a little extra care.
          </p>
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="overflow-hidden rounded-card border border-border-light bg-paper">
            <img
              src="/assets/hf_20260223_003224_2546a808-e26b-4a94-a0e6-de559c2d9136.jpeg"
              alt={`${featuredDish.name} plated dish`}
              className="h-64 w-full object-cover md:h-80"
            />
            <div className="border-t border-border-light p-6">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-semibold text-text-dark">{featuredDish.name}</h3>
                <div className="flex items-center gap-3">
                  {featuredDish.badge ? (
                    <span className="badge border-lantern text-lantern">{featuredDish.badge}</span>
                  ) : null}
                  <span className="text-sm font-semibold text-text-dark">{featuredDish.price}</span>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted-light">{featuredDish.description}</p>
            </div>
          </article>
          <div className="rounded-card border border-border-light bg-paper p-6">
            <h3 className="text-sm uppercase tracking-[0.3em] text-muted-light">More favorites</h3>
            <div className="mt-5 space-y-4 text-sm">
              {favorites.map((dish) => (
                <div key={dish.name} className="border-b border-border-light pb-4 last:border-b-0">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-medium text-text-dark">{dish.name}</span>
                    <span className="text-muted-light">{dish.price}</span>
                  </div>
                  <p className="mt-2 text-xs text-muted-light">{dish.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
