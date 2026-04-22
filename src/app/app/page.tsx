import Link from "next/link";
import Topbar from "@/components/app/topbar";
import {
  Activity,
  ArrowUpRight,
  Bot,
  Clock3,
  FileWarning,
  FolderOpen,
  Search,
  Settings,
  Sparkles,
  Wrench,
} from "lucide-react";

const weakLinks = [
  {
    title: "Retrieval relevance is low",
    severity: "Critical",
    score: "8.7",
    description:
      "Context is missing important supporting information in key steps.",
    icon: Search,
  },
  {
    title: "Prompt clarity is hurting outputs",
    severity: "High",
    score: "7.1",
    description:
      "Instructions are too broad and cause the model to drift.",
    icon: FileWarning,
  },
  {
    title: "Tool call failures cause retries",
    severity: "Medium",
    score: "6.3",
    description:
      "Tool errors are increasing latency and wasted cost.",
    icon: Wrench,
  },
];

const recentReports = [
  {
    name: "Support Agent Audit",
    type: "Support Bot",
    score: "72",
    date: "Today",
  },
  {
    name: "Research Workflow Review",
    type: "Research Agent",
    score: "81",
    date: "Yesterday",
  },
  {
    name: "Internal Copilot Check",
    type: "Internal Copilot",
    score: "68",
    date: "2 days ago",
  },
];

export default function AppPage() {
  return (
    <main className="min-h-screen bg-[#fafafa] text-black">
      <div className="grid min-h-screen lg:grid-cols-[240px_1fr]">
        
        {/* Sidebar */}
        <aside className="hidden border-r border-gray-200 bg-white lg:block">
          <div className="flex h-full flex-col p-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center border border-gray-200 bg-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[16px] font-medium tracking-[-0.03em]">
                  WeakLinks
                </p>
                <p className="text-[12px] text-gray-500">Dashboard</p>
              </div>
            </Link>

            <nav className="mt-10 space-y-2">
              <a className="flex items-center gap-3 border border-gray-200 bg-gray-50 px-4 py-3 text-[14px] font-medium text-black">
                <Activity className="h-4 w-4" />
                Overview
              </a>

              <a className="flex items-center gap-3 px-4 py-3 text-[14px] text-gray-600 hover:bg-gray-50">
                <FolderOpen className="h-4 w-4" />
                Reports
              </a>

              <a className="flex items-center gap-3 px-4 py-3 text-[14px] text-gray-600 hover:bg-gray-50">
                <Bot className="h-4 w-4" />
                Workflows
              </a>

              <a className="flex items-center gap-3 px-4 py-3 text-[14px] text-gray-600 hover:bg-gray-50">
                <ArrowUpRight className="h-4 w-4" />
                Comparisons
              </a>

              <a className="flex items-center gap-3 px-4 py-3 text-[14px] text-gray-600 hover:bg-gray-50">
                <Settings className="h-4 w-4" />
                Settings
              </a>
            </nav>

            <div className="mt-auto border border-gray-200 bg-white p-4">
              <p className="text-[12px] uppercase tracking-[0.14em] text-gray-400">
                Upgrade
              </p>
              <h3 className="mt-3 text-[16px] font-medium">
                Unlock more analyses
              </h3>
              <p className="mt-2 text-[13px] leading-6 text-gray-500">
                Get more workflow runs, comparisons, and exports with Pro.
              </p>

              <button className="button-primary mt-4 w-full">
                Upgrade to Pro
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="min-w-0">
          <Topbar />

          <section className="px-5 py-6 md:px-8 md:py-8">

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <div className="border border-gray-200 bg-white p-5">
                <p className="text-[12px] uppercase tracking-[0.14em] text-gray-400">
                  Workflow Health Score
                </p>
                <p className="mt-3 text-[42px] font-medium tracking-[-0.05em]">
                  72
                </p>
                <p className="mt-2 text-[13px] text-gray-500">
                  Average across recent runs
                </p>
              </div>

              <div className="border border-gray-200 bg-white p-5">
                <p className="text-[12px] uppercase tracking-[0.14em] text-gray-400">
                  Avg Latency
                </p>
                <p className="mt-3 text-[42px] font-medium tracking-[-0.05em]">
                  3.8s
                </p>
                <p className="mt-2 text-[13px] text-gray-500">
                  Tool-heavy steps are slowing things down
                </p>
              </div>

              <div className="border border-gray-200 bg-white p-5">
                <p className="text-[12px] uppercase tracking-[0.14em] text-gray-400">
                  Cost / Run
                </p>
                <p className="mt-3 text-[42px] font-medium tracking-[-0.05em]">
                  $0.21
                </p>
                <p className="mt-2 text-[13px] text-gray-500">
                  Estimated per workflow
                </p>
              </div>

              <div className="border border-gray-200 bg-white p-5">
                <p className="text-[12px] uppercase tracking-[0.14em] text-gray-400">
                  Open Issues
                </p>
                <p className="mt-3 text-[42px] font-medium tracking-[-0.05em]">
                  3
                </p>
                <p className="mt-2 text-[13px] text-gray-500">
                  Ranked by severity
                </p>
              </div>
            </div>

            {/* Weak Links + Right Panel */}
            <div className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
              
              <div className="border border-gray-200 bg-white">
                <div className="border-b border-gray-200 px-5 py-4">
                  <h2 className="text-[20px] font-medium tracking-[-0.04em]">
                    Top 3 Weak Links
                  </h2>
                </div>

                <div className="space-y-3 p-4">
                  {weakLinks.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="border border-gray-200 p-4"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <div className="flex h-10 w-10 items-center justify-center border border-gray-200 bg-gray-50">
                              <Icon className="h-4 w-4" />
                            </div>

                            <div>
                              <p className="text-[15px] font-medium">
                                {item.title}
                              </p>
                              <p className="mt-1 text-[13px] text-gray-500">
                                {item.description}
                              </p>
                            </div>
                          </div>

                          <div className="text-right">
                            <p className="text-[18px] font-medium">
                              {item.score}
                            </p>
                            <p className="text-[12px] text-gray-500">
                              {item.severity}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-6">
                <div className="border border-gray-200 bg-white p-5">
                  <h3 className="text-[18px] font-medium">
                    Recommended next action
                  </h3>

                  <p className="mt-3 text-[14px] text-gray-600">
                    Tighten retrieval filters, reduce fallback retries, and
                    simplify prompt instructions for better results.
                  </p>

                  <button className="button-primary mt-4">
                    Apply fixes
                  </button>
                </div>

                <div className="border border-gray-200 bg-white p-5">
                  <h3 className="text-[18px] font-medium">
                    Expected impact
                  </h3>

                  <div className="mt-4 space-y-3 text-[14px]">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Latency</span>
                      <span className="font-medium">-38%</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500">Error rate</span>
                      <span className="font-medium">-24%</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500">Cost</span>
                      <span className="font-medium">-19%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Reports */}
            <div className="mt-6 border border-gray-200 bg-white">
              <div className="border-b border-gray-200 px-5 py-4">
                <h2 className="text-[20px] font-medium">
                  Recent Reports
                </h2>
              </div>

              <div className="divide-y divide-gray-100">
                {recentReports.map((report) => (
                  <div
                    key={report.name}
                    className="flex items-center justify-between px-5 py-4"
                  >
                    <div>
                      <p className="text-[14px] font-medium">
                        {report.name}
                      </p>
                      <p className="text-[12px] text-gray-500">
                        {report.type}
                      </p>
                    </div>

                    <div className="flex items-center gap-6">
                      <span className="text-[14px] text-gray-600">
                        {report.score}
                      </span>

                      <span className="text-[13px] text-gray-500">
                        {report.date}
                      </span>

                      <button className="button-secondary min-h-[40px] px-4">
                        Open
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </section>
        </div>
      </div>
    </main>
  );
}