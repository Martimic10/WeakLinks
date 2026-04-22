import {
  ArrowRight,
  Bot,
  Clock3,
  FileWarning,
  Search,
  Sparkles,
  Wrench,
} from "lucide-react";

const weakLinks = [
  {
    title: "Retrieval relevance is low",
    description: "Context is missing important supporting information.",
    score: "8.7",
    severity: "Critical",
    icon: Search,
  },
  {
    title: "Prompt clarity is hurting outputs",
    description: "Instructions are too broad and create output drift.",
    score: "7.1",
    severity: "High",
    icon: FileWarning,
  },
  {
    title: "Tool call failures cause retries",
    description: "Retries are increasing latency and wasted cost.",
    score: "6.3",
    severity: "Medium",
    icon: Wrench,
  },
];

export default function Hero() {
  return (
    <section className="overflow-hidden bg-white">
      <div className="section-container pt-10 md:pt-14">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mx-auto max-w-[13ch] text-[38px] font-medium leading-[0.98] tracking-[-0.055em] text-black sm:text-[46px] md:text-[68px]">
            Turn weak workflows into reliable AI systems.
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-[16px] leading-7 text-gray-500 sm:text-[18px] sm:leading-8">
            Upload traces, prompts, and logs. WeakLinks finds the weakest parts
            of your AI workflow, explains why they matter, and shows what to fix next.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#cta" className="button-primary w-full sm:w-auto">
              Analyze a workflow
            </a>

            <a href="#how-it-works" className="button-secondary w-full sm:w-auto">
              See how it works
            </a>
          </div>

          <p className="mt-4 text-[13px] text-gray-400 sm:text-[14px]">
            No complex setup required
          </p>
        </div>
      </div>

      <div className="mt-12 md:mt-16">
        <div className="mockup-blur border-y border-gray-200/80 px-3 py-6 sm:px-4 sm:py-8 md:px-6 md:py-10">
          <div className="section-container max-w-[1100px]">
            <div className="mx-auto max-w-[980px] overflow-hidden rounded-[24px] border border-gray-200 bg-white shadow-[0_20px_70px_rgba(0,0,0,0.08)] sm:rounded-[28px]">
              <div className="grid md:grid-cols-[190px_1fr] lg:grid-cols-[210px_1fr]">
                <aside className="hidden border-r border-gray-200 bg-[#fbfbfb] p-5 md:block">
                  <div className="mb-8 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white">
                      <Sparkles className="h-4 w-4 text-black" />
                    </div>
                    <div>
                      <p className="text-[15px] font-medium tracking-[-0.02em] text-black">
                        WeakLinks
                      </p>
                      <p className="text-[12px] text-gray-500">
                        Workflow auditor
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {[
                      "Dashboard",
                      "Reports",
                      "Comparisons",
                      "Sources",
                      "Exports",
                      "Settings",
                    ].map((item, index) => (
                      <div
                        key={item}
                        className={`rounded-2xl px-4 py-3 text-[14px] ${
                          index === 0
                            ? "border border-gray-200 bg-white text-black shadow-sm"
                            : "text-gray-500"
                        }`}
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 rounded-[20px] border border-gray-200 bg-white p-4">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-gray-400">
                      Workflow type
                    </p>
                    <p className="mt-3 text-[14px] font-medium text-black">
                      Support agent
                    </p>
                    <p className="mt-1 text-[12px] leading-5 text-gray-500">
                      142 steps analyzed
                    </p>
                  </div>
                </aside>

                <div className="bg-white p-4 sm:p-5 md:p-6 lg:p-7">
                  <div className="flex items-center justify-between border-b border-gray-200 pb-4 md:hidden">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white">
                        <Sparkles className="h-4 w-4 text-black" />
                      </div>
                      <div>
                        <p className="text-[14px] font-medium text-black">WeakLinks</p>
                        <p className="text-[11px] text-gray-500">Workflow auditor</p>
                      </div>
                    </div>

                    <button className="rounded-full border border-gray-200 px-3 py-2 text-[12px] font-medium text-black transition hover:bg-gray-50">
                      Export
                    </button>
                  </div>

                  <div className="mt-4 border-b border-gray-200 pb-5 md:mt-0 md:pb-6">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div>
                        <p className="text-[12px] text-gray-500 sm:text-[13px]">
                          Workflow Health Score
                        </p>

                        <div className="mt-2 flex items-end gap-2">
                          <span className="text-[42px] font-medium leading-none tracking-[-0.06em] text-black sm:text-[52px] md:text-[56px] lg:text-[60px]">
                            72
                          </span>
                          <span className="pb-1.5 text-[15px] text-gray-400 sm:pb-2 sm:text-[18px]">
                            /100
                          </span>
                        </div>

                        <div className="mt-4 h-2 w-full max-w-[240px] rounded-full bg-gray-100 sm:max-w-[280px] md:max-w-[320px]">
                          <div className="h-2 w-[72%] rounded-full bg-black" />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 lg:min-w-[240px]">
                        <div className="rounded-[18px] border border-gray-200 p-3 sm:p-4">
                          <p className="text-[10px] uppercase tracking-[0.14em] text-gray-400 sm:text-[11px]">
                            Avg latency
                          </p>
                          <p className="mt-2 text-[20px] font-medium tracking-[-0.03em] text-black sm:text-[24px]">
                            3.8s
                          </p>
                        </div>

                        <div className="rounded-[18px] border border-gray-200 p-3 sm:p-4">
                          <p className="text-[10px] uppercase tracking-[0.14em] text-gray-400 sm:text-[11px]">
                            Cost / run
                          </p>
                          <p className="mt-2 text-[20px] font-medium tracking-[-0.03em] text-black sm:text-[24px]">
                            $0.21
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 hidden flex-wrap gap-3 sm:flex">
                      <button className="rounded-full border border-gray-200 bg-white px-4 py-2 text-[13px] font-medium text-black transition hover:bg-gray-50">
                        Export
                      </button>
                      <button className="rounded-full bg-black px-4 py-2 text-[13px] font-medium text-white transition hover:bg-neutral-800">
                        Re-run analysis
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-4 pt-5 lg:grid-cols-[1.2fr_0.8fr]">
                    <div className="rounded-[22px] border border-gray-200">
                      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-4 sm:px-5">
                        <div>
                          <h3 className="text-[18px] font-medium tracking-[-0.04em] text-black sm:text-[20px] md:text-[22px]">
                            Top 3 Weak Links
                          </h3>
                          <p className="mt-1 text-[12px] text-gray-500 sm:text-[13px]">
                            Highest-impact issues in this workflow
                          </p>
                        </div>

                        <button className="hidden rounded-full border border-gray-200 px-4 py-2 text-[13px] font-medium text-black transition hover:bg-gray-50 sm:block">
                          Full report
                        </button>
                      </div>

                      <div className="space-y-3 p-3 sm:p-4">
                        {weakLinks.map((item) => {
                          const Icon = item.icon;

                          return (
                            <div
                              key={item.title}
                              className="rounded-[18px] border border-gray-200 p-3 sm:rounded-[22px] sm:p-4"
                            >
                              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                <div className="flex items-start gap-3">
                                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-gray-50 sm:h-11 sm:w-11">
                                    <Icon className="h-4 w-4 text-black" />
                                  </div>

                                  <div>
                                    <p className="text-[14px] font-medium text-black sm:text-[15px]">
                                      {item.title}
                                    </p>
                                    <p className="mt-1 text-[12px] leading-5 text-gray-500 sm:text-[13px] sm:leading-6">
                                      {item.description}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-end justify-between sm:block sm:text-right">
                                  <p className="text-[18px] font-medium tracking-[-0.03em] text-black sm:text-[20px]">
                                    {item.score}
                                  </p>
                                  <p className="text-[11px] text-gray-500 sm:text-[12px]">
                                    {item.severity}
                                  </p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="rounded-[22px] border border-gray-200 p-4 sm:p-5">
                        <div className="flex items-center gap-2">
                          <Clock3 className="h-4 w-4 text-gray-500" />
                          <p className="text-[10px] uppercase tracking-[0.14em] text-gray-400 sm:text-[11px]">
                            Avg latency
                          </p>
                        </div>
                        <p className="mt-3 text-[28px] font-medium tracking-[-0.04em] text-black sm:text-[32px] md:text-[34px]">
                          3.8s
                        </p>
                        <p className="mt-2 text-[13px] leading-6 text-gray-500 sm:text-[14px] sm:leading-7">
                          Tool-heavy steps are causing repeated delays.
                        </p>
                      </div>

                      <div className="rounded-[22px] border border-gray-200 p-4 sm:p-5">
                        <div className="flex items-center gap-2">
                          <Bot className="h-4 w-4 text-gray-500" />
                          <p className="text-[10px] uppercase tracking-[0.14em] text-gray-400 sm:text-[11px]">
                            Recommended fix
                          </p>
                        </div>
                        <p className="mt-3 text-[13px] leading-6 text-gray-600 sm:text-[14px] sm:leading-7">
                          Tighten retrieval filters, reduce fallback retries, and
                          simplify prompt instructions around tool selection.
                        </p>
                      </div>

                      <div className="rounded-[22px] border border-gray-200 p-4 sm:p-5">
                        <div className="flex items-center gap-2">
                          <ArrowRight className="h-4 w-4 text-gray-500" />
                          <p className="text-[10px] uppercase tracking-[0.14em] text-gray-400 sm:text-[11px]">
                            Expected impact
                          </p>
                        </div>

                        <div className="mt-4 space-y-3">
                          <div className="flex items-center justify-between text-[13px] sm:text-[14px]">
                            <span className="text-gray-500">Latency</span>
                            <span className="font-medium text-black">-38%</span>
                          </div>
                          <div className="flex items-center justify-between text-[13px] sm:text-[14px]">
                            <span className="text-gray-500">Error rate</span>
                            <span className="font-medium text-black">-24%</span>
                          </div>
                          <div className="flex items-center justify-between text-[13px] sm:text-[14px]">
                            <span className="text-gray-500">Cost / run</span>
                            <span className="font-medium text-black">-19%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
                    <div className="rounded-full border border-gray-200 px-3 py-2 text-[12px] text-gray-600 sm:px-4 sm:text-[13px]">
                      Prompt quality
                    </div>
                    <div className="rounded-full border border-gray-200 px-3 py-2 text-[12px] text-gray-600 sm:px-4 sm:text-[13px]">
                      Retrieval relevance
                    </div>
                    <div className="rounded-full border border-gray-200 px-3 py-2 text-[12px] text-gray-600 sm:px-4 sm:text-[13px]">
                      Tool reliability
                    </div>
                    <div className="rounded-full border border-gray-200 px-3 py-2 text-[12px] text-gray-600 sm:px-4 sm:text-[13px]">
                      Human handoff gaps
                    </div>
                  </div>

                  <div className="mt-5 sm:hidden">
                    <button className="w-full rounded-full bg-black px-4 py-3 text-[13px] font-medium text-white transition hover:bg-neutral-800">
                      Re-run analysis
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}