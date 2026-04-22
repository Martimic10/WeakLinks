import { FileSearch, ShieldAlert, Sparkles, Wrench } from "lucide-react";

const features = [
  {
    title: "Expert-style diagnosis",
    description:
      "WeakLinks feels like a product health assistant, not a telemetry dashboard.",
    bullets: ["Ranked weak links", "Plain-English explanations", "Clear next actions"],
    icon: Sparkles,
  },
  {
    title: "Evidence you can trust",
    description:
      "See trace snippets, prompt examples, and workflow signals behind every issue.",
    bullets: ["Prompt evidence", "Trace snippets", "Behavior patterns"],
    icon: FileSearch,
  },
  {
    title: "Actionable fixes",
    description:
      "Get suggested improvements for prompts, retrieval, tool logic, and workflow design.",
    bullets: ["Fix suggestions", "Simpler iteration", "Prioritized changes"],
    icon: Wrench,
  },
  {
    title: "Less noise, more clarity",
    description:
      "Understand latency spikes, retry loops, and hallucination risk without drowning in logs.",
    bullets: ["Latency & cost", "Risk detection", "Workflow clarity"],
    icon: ShieldAlert,
  },
];

export default function Features() {
  return (
    <section id="features" className="section-spacing">
      <div className="section-container">
        <div className="mb-16 max-w-2xl">
          <p className="eyebrow mb-4">Features</p>
          <h2 className="section-title max-w-[12ch]">
            A cleaner way to inspect AI workflows.
          </h2>
          <p className="section-subtitle mt-5 max-w-[56ch]">
            Built to surface what matters, explain why it matters, and help teams
            improve quickly.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div key={feature.title} className="grid overflow-hidden border border-gray-200 bg-white">
                <div className="p-8 md:p-10">
                  <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full border border-gray-200">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="text-[32px] font-medium leading-[1.05] tracking-[-0.04em]">
                    {feature.title}
                  </h3>

                  <p className="mt-4 text-[16px] leading-8 text-gray-600">
                    {feature.description}
                  </p>

                  <div className="mt-8 space-y-3">
                    {feature.bullets.map((bullet) => (
                      <div key={bullet} className="flex items-center gap-3 text-[15px] text-gray-600">
                        <span className="h-2 w-2 rounded-full bg-gray-400" />
                        {bullet}
                      </div>
                    ))}
                  </div>

                  <div className="mt-8">
                    <a href="#cta" className="button-secondary">
                      Learn more
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}