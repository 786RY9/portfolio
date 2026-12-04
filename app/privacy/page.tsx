import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Notice - Rashid Yaseen",
  description: "How Google Tag Manager and tags configured in its container may handle information on this site.",
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-black px-6 pb-24 pt-32 text-white">
      <article className="mx-auto max-w-3xl">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.5em] text-white/40">
          Privacy
        </p>
        <h1 className="font-serif text-5xl font-black italic sm:text-7xl">
          Privacy notice
        </h1>
        <section className="mt-10 space-y-4 text-sm leading-relaxed text-white/60">
          <h2 className="text-lg font-semibold text-white">Google Tag Manager</h2>
          <p>
            This site loads Google Tag Manager, a tool for loading and managing
            tags. Tags configured in its container may collect information about
            your visit and may use cookies or similar technologies. The data
            collected and technologies used depend on the tags configured in
            that container.
          </p>
          <p>
            Installing Google Tag Manager does not by itself mean that a Google
            Analytics 4 measurement tag or analytics reporting is configured.
          </p>
        </section>
      </article>
    </main>
  )
}
