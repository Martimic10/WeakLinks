import { Upload, Sparkles, TrendingUp } from "lucide-react";

const steps = [
  {
    title: "Upload your workflow",
    description:
      "Upload a trace, log, CSV, or prompt/output sample to give WeakLinks the workflow context it needs.",
    icon: Upload,
  },
  {
    title: "Get a ranked diagnosis",
    description:
      "WeakLinks analyzes the workflow across reliability, cost, latency, and output quality, then ranks the biggest issues.",
    icon: Sparkles,
  },
  {
    title: "Fix and improve",
    description:
      "Use the report to make better prompt, retrieval, and tool-chain decisions, then compare your next run over time.",
    icon: TrendingUp,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-spacing">
      <div className="section-container">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="eyebrow mb-4">How it works</p>
          <h2 className="section-title">Three simple steps.</h2>
          <p className="section-subtitle mt-5">
            A short flow designed to get users to value quickly without turning
            the product into another heavy observability setup.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="border border-gray-200 bg-white p-8"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[13px] text-gray-400">0{index + 1}</span>
                </div>

                <h3 className="text-[24px] font-medium tracking-[-0.03em] text-black">
                  {step.title}
                </h3>
                <p className="mt-4 text-[15px] leading-7 text-gray-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}