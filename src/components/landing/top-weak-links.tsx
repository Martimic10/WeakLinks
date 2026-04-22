import { ChevronRight, Search, FileText, Wrench } from "lucide-react";

const issues = [
  {
    number: "01",
    title: "Retrieval relevance is low",
    description:
      "The retrieved context is missing key information, which leads to weaker final answers.",
    score: "8.7",
    label: "Critical",
    icon: Search,
  },
  {
    number: "02",
    title: "Prompt clarity is hurting outputs",
    description:
      "Instructions are too broad or inconsistent, making the model drift or skip constraints.",
    score: "7.1",
    label: "High",
    icon: FileText,
  },
  {
    number: "03",
    title: "Tool call failures cause retries",
    description:
      "Tool errors are increasing retries, latency, and wasted cost without improving results.",
    score: "6.3",
    label: "Medium",
    icon: Wrench,
  },
];

export default function TopWeakLinks() {
  return (
    <section id="weak-links" className="section-spacing">
      <div className="section-container">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="eyebrow mb-4">Top 3 Weak Links</p>
          <h2 className="section-title">Here are the issues holding your workflow back.</h2>
          <p className="section-subtitle mt-5">
            WeakLinks ranks the highest-impact problems first so you know what to fix next.
          </p>
        </div>

        <div className="mx-auto max-w-5xl space-y-5">
          {issues.map((issue) => {
            const Icon = issue.icon;

            return (
              <div
                key={issue.number}
                className="border border-gray-200 bg-white p-6 md:p-7"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gray-200 text-[14px] text-gray-500">
                      {issue.number}
                    </div>

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 border border-gray-200">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <h3 className="text-[22px] font-medium tracking-[-0.03em]">
                        {issue.title}
                      </h3>
                      <p className="mt-3 max-w-3xl text-[15px] leading-7 text-gray-600">
                        {issue.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-5 md:justify-end">
                    <div className="text-right">
                      <p className="text-[26px] font-medium tracking-[-0.04em]">{issue.score}</p>
                      <p className="text-[13px] text-gray-500">{issue.label}</p>
                    </div>

                    <button className="flex h-12 w-12 items-center justify-center border border-gray-200 transition hover:bg-gray-50">
                      <ChevronRight className="h-4 w-4" />
                    </button>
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