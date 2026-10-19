import ScrollReveal from "./ScrollReveal";

const focusItems = [
  "System design & distributed architecture",
  "Secure application development",
  "Scalable backend systems",
];

export default function About() {
  return (
    <section id="about" className="bg-white border-t border-ink-100 overflow-hidden">
      <div className="section-container">

        {/* Section label */}
        <ScrollReveal variant="fade-up" delay={0}>
          <p className="section-label">
            <span className="font-mono">01</span>
            <span className="w-6 h-px bg-ink-300" />
            About
          </p>
        </ScrollReveal>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-10">

            <ScrollReveal variant="fade-up" delay={60}>
              <h2 className="text-heading">
                Engineer by training.<br />Builder by instinct.
              </h2>
            </ScrollReveal>

            <div className="space-y-5 text-body max-w-prose">
              <ScrollReveal variant="fade-up" delay={120}>
                <p>
                  I'm Alan — a full stack developer based in India. I focus on
                  building real systems: marketplaces, recruitment tools, security
                  platforms. Products that handle real users and real data.
                </p>
              </ScrollReveal>
              <ScrollReveal variant="fade-up" delay={160}>
                <p>
                  My approach is straightforward: understand the problem deeply,
                  design a clean architecture, then build and ship it. I care about
                  security at every layer, not as an afterthought.
                </p>
              </ScrollReveal>
              <ScrollReveal variant="fade-up" delay={200}>
                <p>
                  I work across the stack — Django and Node on the backend,
                  React and Angular on the frontend, with relational databases
                  and clean API design in between.
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal variant="scale-in" delay={240}>
              <div className="pt-2">
                <h3 className="text-2xs font-bold uppercase tracking-widest text-ink-400 font-mono mb-5">
                  Currently deepening
                </h3>
                <ul className="space-y-3">
                  {focusItems.map((item, i) => (
                    <ScrollReveal key={item} variant="fade-left" delay={280 + i * 60}>
                      <li className="flex items-center gap-3 text-sm font-medium text-ink-700">
                        <span
                          className="inline-block w-1 h-1 rounded-full flex-shrink-0"
                          style={{ backgroundColor: "var(--accent-blue)" }}
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    </ScrollReveal>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </div>
    </section>
  );
}
