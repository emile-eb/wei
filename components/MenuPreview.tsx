const menu = [
  {
    title: "Appetizers",
    items: [
      { name: "Scallion pancakes", price: "$__" },
      { name: "Cucumber salad", price: "$__" },
      { name: "Chili crisp wontons", price: "$__" },
      { name: "Tea eggs", price: "$__" },
    ],
  },
  {
    title: "Noodles",
    items: [
      { name: "Hand-pulled lo mein", price: "$__" },
      { name: "Dan dan noodles", price: "$__" },
      { name: "Garlic sesame noodles", price: "$__" },
      { name: "Broth noodle bowl", price: "$__" },
    ],
  },
  {
    title: "Mains",
    items: [
      { name: "Salt & pepper shrimp", price: "$__" },
      { name: "Mapo-style tofu", price: "$__" },
      { name: "Ginger beef", price: "$__" },
      { name: "Charred eggplant", price: "$__" },
    ],
  },
];

export default function MenuPreview() {
  return (
    <section className="section-pad bg-ivory text-text-dark">
      <div className="container-shell">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-light">Menu</p>
            <h2 className="mt-3 text-3xl font-serif font-semibold md:text-4xl">Order your favorites</h2>
          </div>
          <a
            href="/menu"
            className="text-sm text-text-dark underline decoration-border-light underline-offset-4 hover:decoration-lantern"
          >
            Full Menu
          </a>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {menu.map((column) => (
            <div key={column.title}>
              <h3 className="text-lg font-semibold text-text-dark">{column.title}</h3>
              <div className="my-3 h-px w-16 bg-border-light" />
              <div className="space-y-3 text-sm">
                {column.items.map((item) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <span className="text-text-dark">{item.name}</span>
                    <span className="flex-1 border-b border-dotted border-border-light" />
                    <span className="text-muted-light">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-light">
          Full menu includes vegetarian and vegan options.
        </p>
      </div>
    </section>
  );
}
