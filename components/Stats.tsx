import { practiceAreas } from "@/lib/practiceAreas";

// Numbers are rendered as plain server HTML (no count-up animation) so that
// crawlers, link previews and visitors who haven't scrolled yet all see the
// real figures instead of the animation's starting value of 0.
const FOUNDED = 2004;

const stats = [
  { value: new Date().getFullYear() - FOUNDED, suffix: "+", label: "Years of Practice" },
  { value: 1500,                               suffix: "+", label: "Cases Handled"     },
  { value: practiceAreas.length,               suffix: "",  label: "Practice Areas"    },
  { value: 98,                                 suffix: "%", label: "Client Retention"  },
];

export default function Stats() {
  return (
    <section className="relative py-20 bg-ink-800 text-white border-y border-gold/10">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,97,0.08),transparent_60%)]" />
      <div className="container relative grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
        {stats.map((s) => (
          <div key={s.label} className="space-y-2">
            <div className="font-serif text-5xl md:text-6xl">
              <span className="inline-flex items-baseline">
                <span>{s.value.toLocaleString("en-US")}</span>
                <span className="text-gold">{s.suffix}</span>
              </span>
            </div>
            <div className="text-xs md:text-sm uppercase tracking-widestx text-white/60">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
