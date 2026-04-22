import { ArrowRight } from "lucide-react";

const beforeMetrics = [
  { label: "Workflow Health Score", value: "52/100" },
  { label: "Avg. latency", value: "8.4s" },
  { label: "Error rate", value: "18%" },
  { label: "Cost per run", value: "$0.42" },
  { label: "Hallucination risk", value: "High" },
];

const afterMetrics = [
  { label: "Workflow Health Score", value: "86/100" },
  { label: "Avg. latency", value: "3.1s" },
  { label: "Error rate", value: "4%" },
  { label: "Cost per run", value: "$0.16" },
  { label: "Hallucination risk", value: "Low" },
];

export default function BeforeAfter() {
  return (
    <section className="section-spacing">
      <div className="section-container">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="eyebrow mb-4">Before / After</p>
          <h2 className="section-title">Fix the weak links. See the impact.</h2>
          <p className="section-subtitle mt-5">
            The goal is not more reporting. The goal is a healthier, faster, and
            more reliable AI workflow after each analysis.
          </p>
        </div>

        <div className="grid items-center gap-6 lg:grid-cols-[1fr_80px_1fr]">
          <div className="border border-gray-200 bg-white p-8">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
              <p className="text-[18px] font-medium tracking-[-0.02em]">Before</p>
            </div>

            <div className="space-y-5">
              {beforeMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-center justify-between border-b border-gray-100 pb-4 text-[15px]"
                >
                  <span className="text-gray-600">{metric.label}</span>
                  <span className="font-medium text-black">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gray-200 bg-white">
              <ArrowRight className="h-5 w-5" />
            </div>
          </div>

          <div className="border border-gray-200 bg-white p-8">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
              <p className="text-[18px] font-medium tracking-[-0.02em]">After</p>
            </div>

            <div className="space-y-5">
              {afterMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-center justify-between border-b border-gray-100 pb-4 text-[15px]"
                >
                  <span className="text-gray-600">{metric.label}</span>
                  <span className="font-medium text-black">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}