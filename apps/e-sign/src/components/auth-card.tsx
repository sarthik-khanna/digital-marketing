/** The centred card used by the forgot- and reset-password pages. */
export function AuthCard({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <div className="relative px-4 py-10 sm:py-16">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <section aria-labelledby="auth-card-title" className="mx-auto max-w-md rounded-3xl border bg-card p-6 shadow-sm sm:p-8">
        <h1 id="auth-card-title" className="text-2xl font-semibold">
          {title}
        </h1>
        <p className="mt-1 mb-6 text-sm text-muted-foreground">{description}</p>
        {children}
      </section>
    </div>
  );
}
