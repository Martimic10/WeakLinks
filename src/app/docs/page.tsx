import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  FileText,
  Search,
  Sparkles,
  Workflow,
  Wrench,
} from "lucide-react";

const sidebarLinks = [
  {
    group: "Getting Started",
    items: [
      "What is WeakLinks?",
      "How it works",
      "Supported inputs",
    ],
  },
  {
    group: "Core Concepts",
    items: [
      "Weak links",
      "Workflow health score",
      "Evidence snippets",
      "Recommendations",
    ],
  },
  {
    group: "Reports",
    items: [
      "Top 3 weak links",
      "Comparisons",
      "Exports",
    ],
  },
];

export default function DocsPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur-xl">
        <div className="section-container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white">
              <Sparkles className="h-4 w-4 text-black" />
            </div>
            <span className="text-[17px] font-medium tracking-[-0.03em]">
              WeakLinks Docs
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-[13px] text-gray-500 md:flex">
              <Search className="h-4 w-4" />
              Search docs
            </div>

            <Link href="/" className="button-secondary min-h-[44px] px-4">
              <ArrowLeft className="h-4 w-4" />
              Back to site
            </Link>
          </div>
        </div>
      </header>

      <div className="section-container grid gap-10 py-10 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-8">
            {sidebarLinks.map((section) => (
              <div key={section.group}>
                <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.14em] text-gray-400">
                  {section.group}
                </p>
                <div className="space-y-2">
                  {section.items.map((item, index) => (
                    <a
                      key={item}
                      href="#"
                      className={`block rounded-xl px-3 py-2 text-[14px] transition ${
                        section.group === "Getting Started" && index === 0
                          ? "bg-gray-50 text-black"
                          : "text-gray-600 hover:bg-gray-50 hover:text-black"
                      }`}
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </aside>

        <section className="min-w-0">
          <div className="max-w-4xl">
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <div className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-[12px] text-gray-600">
                Documentation
              </div>
              <div className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-[12px] text-gray-600">
                Getting Started
              </div>
            </div>

            <h1 className="text-[40px] font-medium leading-[1] tracking-[-0.05em] md:text-[56px]">
              What is WeakLinks?
            </h1>

            <p className="mt-6 max-w-3xl text-[18px] leading-8 text-gray-600">
              WeakLinks is an AI workflow auditor for LLM apps and agents. It helps
              teams upload traces, prompts, logs, and workflow outputs to identify
              the biggest failure points across reliability, latency, cost, and
              output quality.
            </p>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <div className="rounded-[20px] border border-gray-200 p-5">
                <Workflow className="h-5 w-5 text-black" />
                <h3 className="mt-4 text-[18px] font-medium tracking-[-0.03em]">
                  Analyze workflows
                </h3>
                <p className="mt-2 text-[14px] leading-7 text-gray-600">
                  Upload support bots, copilots, or internal agent traces.
                </p>
              </div>

              <div className="rounded-[20px] border border-gray-200 p-5">
                <FileText className="h-5 w-5 text-black" />
                <h3 className="mt-4 text-[18px] font-medium tracking-[-0.03em]">
                  Surface weak links
                </h3>
                <p className="mt-2 text-[14px] leading-7 text-gray-600">
                  Get a ranked explanation of what is breaking your AI workflow.
                </p>
              </div>

              <div className="rounded-[20px] border border-gray-200 p-5">
                <Wrench className="h-5 w-5 text-black" />
                <h3 className="mt-4 text-[18px] font-medium tracking-[-0.03em]">
                  Fix faster
                </h3>
                <p className="mt-2 text-[14px] leading-7 text-gray-600">
                  Use evidence and recommendations to improve quickly.
                </p>
              </div>
            </div>

            <div className="mt-14 space-y-12">
              <section>
                <h2 className="text-[28px] font-medium tracking-[-0.04em]">
                  How WeakLinks works
                </h2>
                <p className="mt-4 text-[16px] leading-8 text-gray-600">
                  WeakLinks reviews a single workflow run and identifies the most
                  important issues instead of overwhelming you with telemetry. The
                  product is designed to feel more like an expert audit than a raw
                  observability dashboard.
                </p>
              </section>

              <section>
                <h2 className="text-[28px] font-medium tracking-[-0.04em]">
                  What you can upload
                </h2>
                <div className="mt-5 rounded-[24px] border border-gray-200">
                  <div className="grid border-b border-gray-200 px-5 py-4 text-[14px] font-medium text-gray-500 md:grid-cols-2">
                    <span>Input type</span>
                    <span>Details</span>
                  </div>
                  {[
                    ["JSON traces", "Structured workflow or agent execution logs"],
                    ["CSV exports", "Prompt logs, latency, tool events, or outputs"],
                    ["Plain text", "Prompt and output samples for quick analysis"],
                    ["Manual uploads", "Single run files from internal tools"],
                  ].map(([left, right]) => (
                    <div
                      key={left}
                      className="grid border-b border-gray-100 px-5 py-4 text-[15px] md:grid-cols-2"
                    >
                      <span className="font-medium text-black">{left}</span>
                      <span className="text-gray-600">{right}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-[28px] font-medium tracking-[-0.04em]">
                  Core report outputs
                </h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {[
                    "Top 3 weak links",
                    "Workflow health score",
                    "Evidence snippets",
                    "Fix recommendations",
                    "Before / after comparisons",
                    "Exportable reports",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-[18px] border border-gray-200 px-4 py-4 text-[15px] text-gray-700"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-[28px] font-medium tracking-[-0.04em]">
                  Why teams use it
                </h2>
                <p className="mt-4 text-[16px] leading-8 text-gray-600">
                  Most tools show logs, traces, and metrics. WeakLinks focuses on
                  surfacing what matters most: the weakest points in your AI workflow,
                  why they matter, and what to do next.
                </p>
              </section>
            </div>

            <div className="mt-16 rounded-[28px] border border-gray-200 bg-gray-50 p-6 md:p-8">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[13px] text-gray-500">
                    <BookOpen className="h-4 w-4" />
                    Continue exploring
                  </div>
                  <h3 className="mt-3 text-[24px] font-medium tracking-[-0.04em]">
                    Ready to try WeakLinks?
                  </h3>
                  <p className="mt-2 text-[15px] leading-7 text-gray-600">
                    Go back to the landing page and explore the product.
                  </p>
                </div>

                <Link href="/" className="button-primary">
                  Back to landing page
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}