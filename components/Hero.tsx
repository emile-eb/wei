import { theme } from "@/lib/theme";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(11,13,16,0.45), rgba(11,13,16,0.75)), url('/assets/hf_20260223_001731_cde853b8-bed2-4075-9c53-39fbff8a4689.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container-shell relative z-10 py-28">
        <p className="mb-5 text-xs uppercase tracking-[0.35em] text-muted-dark">Fort Greene</p>
        <h1 className="max-w-xl text-4xl font-semibold leading-tight text-text-light md:text-6xl">
          Lantern-lit Chinese comfort, made with care.
        </h1>
        <p className="mt-6 max-w-xl text-base text-muted-dark md:text-lg">
          Hand-pulled noodles, delicate dumplings, and slow-braised classics with thoughtful
          ingredients and a warm, unhurried pace.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-muted-dark">
          <span>Open 5pm–10pm</span>
          <span className="text-gold">·</span>
          <span>Walk-ins welcome</span>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a href="#menu" className="btn-primary">
            View Menu
          </a>
          <a href="#visit" className="text-sm text-text-light underline decoration-border-dark underline-offset-4 hover:decoration-lantern">
            Visit & Hours
          </a>
        </div>
        <p className="mt-8 text-sm text-muted-dark">
          Hand-pulled noodles, dumplings, and classics, served in a warm lantern-lit room.
        </p>
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 30%, ${theme.colors.lantern}22, transparent 55%)`,
        }}
      />
    </section>
  );
}
