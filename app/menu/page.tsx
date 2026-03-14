const sections = [
  {
    title: "Appetizers",
    items: [
      "Scallion pancakes",
      "Cucumber salad",
      "Chili crisp wontons",
      "Tea eggs",
      "Wood-fired mushrooms",
    ],
  },
  {
    title: "Noodles",
    items: [
      "Hand-pulled lo mein",
      "Dan dan noodles",
      "Broth noodle bowl",
      "Garlic sesame noodles",
      "Cold sesame noodles",
    ],
  },
  {
    title: "Mains",
    items: [
      "Salt & pepper shrimp",
      "Mapo-style tofu",
      "Ginger beef",
      "Charred eggplant",
      "Soy-glazed chicken",
    ],
  },
  {
    title: "Sides",
    items: [
      "Jasmine rice",
      "Pickled vegetables",
      "Chili oil",
      "Seasonal greens",
    ],
  },
];

export default function MenuPage() {
  return (
    <main className="bg-ivory text-text-dark">
      <section className="section-pad">
        <div className="container-shell">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-light">Menu</p>
          <h1 className="mt-3 text-4xl font-semibold md:text-5xl">Full Menu</h1>
          <p className="mt-4 max-w-2xl text-sm text-muted-light md:text-base">
            Seasonal variations, always made from scratch. Prices are placeholders for now.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {sections.map((section) => (
              <div key={section.title} className="rounded-card border border-border-light bg-paper p-6">
                <h2 className="text-xl font-semibold text-text-dark">{section.title}</h2>
                <div className="my-4 h-px bg-border-light" />
                <ul className="space-y-3 text-sm text-text-dark">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-center justify-between">
                      <span>{item}</span>
                      <span className="text-muted-light">$__</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
