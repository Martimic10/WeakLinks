const plans = [
  {
    name: "Free",
    subtitle: "Try it out",
    price: "$0",
    suffix: "/mo",
    description:
      "A simple way to test WeakLinks and understand the value before upgrading.",
    features: [
      "1 workflow analysis",
      "Basic weak-link report",
      "Single export",
    ],
    cta: "Get started",
    featured: false,
    buttonStyle: "button-secondary",
  },
  {
    name: "Pro",
    subtitle: "For builders",
    price: "$29",
    suffix: "/mo",
    description:
      "Best for solo founders and small teams shipping AI workflows regularly.",
    features: [
      "50 analyses / month",
      "Full ranked reports",
      "Before / after comparisons",
      "PDF and CSV export",
    ],
    cta: "Start Pro",
    featured: true,
    buttonStyle: "button-primary",
  },
  {
    name: "Team",
    subtitle: "For teams",
    price: "$99",
    suffix: "/mo",
    description:
      "For product and engineering teams that want shared visibility and collaboration.",
    features: [
      "Unlimited team analyses",
      "Shared workspace",
      "Team comments and history",
      "Priority support",
    ],
    cta: "Start Team",
    featured: false,
    buttonStyle: "button-secondary",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section-spacing">
      <div className="section-container">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="eyebrow mb-4">Pricing</p>
          <h2 className="section-title">Simple, transparent pricing.</h2>
          <p className="section-subtitle mt-5">
            Start free, prove the value, then scale up when you need more
            analyses, comparisons, and team collaboration.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`border p-8 ${
                plan.featured
                  ? "border-black bg-black text-white"
                  : "border-gray-200 bg-white text-black"
              }`}
            >
              <p
                className={`text-[15px] ${
                  plan.featured ? "text-gray-300" : "text-gray-500"
                }`}
              >
                {plan.subtitle}
              </p>

              <h3 className="mt-3 text-[30px] font-medium tracking-[-0.04em]">
                {plan.name}
              </h3>

              <div className="mt-8 flex items-end gap-2">
                <span className="text-[54px] font-medium leading-none tracking-[-0.05em]">
                  {plan.price}
                </span>
                <span
                  className={`pb-1 text-[16px] ${
                    plan.featured ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {plan.suffix}
                </span>
              </div>

              <p
                className={`mt-5 text-[15px] leading-7 ${
                  plan.featured ? "text-gray-300" : "text-gray-600"
                }`}
              >
                {plan.description}
              </p>

              <div className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className={`flex items-center gap-3 text-[15px] ${
                      plan.featured ? "text-gray-200" : "text-gray-700"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 ${
                        plan.featured ? "bg-white" : "bg-black"
                      }`}
                    />
                    {feature}
                  </div>
                ))}
              </div>

              <button
                className={`${plan.buttonStyle} mt-10 w-full ${
                  plan.featured ? "!border-white" : ""
                } ${
                  plan.featured ? "!bg-white !text-black hover:!bg-gray-100" : ""
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}