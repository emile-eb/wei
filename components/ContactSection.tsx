export default function ContactSection() {
  return (
    <section id="contact" className="section-pad bg-charcoal text-text-light">
      <div className="container-shell grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-dark">Contact</p>
          <h2 className="mt-3 text-3xl font-serif font-semibold md:text-4xl">Reserve or reach out</h2>
          <p className="mt-5 text-sm text-muted-dark md:text-base">
            For reservations of six or more, or for private dining inquiries, send a note and we will
            respond within one business day.
          </p>
          <div className="mt-6 space-y-2 text-sm text-muted-dark">
            <p>hello@weisfortgreene.com</p>
            <p>(718) 555-0198</p>
          </div>
        </div>
        <form className="rounded-card border border-border-dark bg-ink/50 p-6">
          <div className="grid gap-4">
            <input
              className="w-full rounded-[10px] border border-border-dark bg-transparent px-4 py-3 text-sm text-text-light placeholder:text-muted-dark"
              placeholder="Name"
            />
            <input
              className="w-full rounded-[10px] border border-border-dark bg-transparent px-4 py-3 text-sm text-text-light placeholder:text-muted-dark"
              placeholder="Email"
              type="email"
            />
            <textarea
              className="min-h-[120px] w-full rounded-[10px] border border-border-dark bg-transparent px-4 py-3 text-sm text-text-light placeholder:text-muted-dark"
              placeholder="Tell us about your evening"
            />
            <button type="button" className="btn-primary w-full">
              Send Inquiry
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
