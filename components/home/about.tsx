export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto grid max-w-[1440px] scroll-mt-20 gap-8 px-5 pt-16 pb-10 md:grid-cols-2 md:px-8 lg:px-16"
    >
      <h2
        id="about-title"
        className="border-t border-[var(--home-line)] pt-6 font-[family-name:var(--font-home-display)] text-[clamp(2.6rem,6vw,6rem)] leading-[1.08] font-medium tracking-[-0.04em] uppercase md:col-span-2"
      >
        About
      </h2>
      <div>
        <h3 className="text-2xl font-medium tracking-tight">
          Muhammad Irfan Fakhri
        </h3>
        <p className="mt-1">Software Engineer</p>
        <p className="mt-4 font-[family-name:var(--font-home-mono)] text-sm text-[var(--home-muted)]">
          Indonesia · GMT+7
        </p>
        <p className="mt-2 text-sm">Available for new opportunities</p>
        <div className="mt-3 flex gap-6 text-sm">
          <a
            className="inline-flex items-center hover:underline"
            href="https://github.com/katsuotz/"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a
            className="inline-flex items-center hover:underline"
            href="https://www.linkedin.com/in/irfan-fakhri/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
      <div className="max-w-[44ch] space-y-5 text-lg leading-relaxed tracking-[-0.015em] lg:text-[1.5rem]">
        <p>
          Since 2019, I’ve built software for school admissions in West Java and
          shipment management at Paxel. At Shieldbase, I build tools that let
          teams put AI workflows together without writing code.
        </p>
        <p>
          In my own time, I take photos on my travels and build small
          experiments for the web.
        </p>
      </div>
    </section>
  )
}
