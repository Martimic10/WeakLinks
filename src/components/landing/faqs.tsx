"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

const faqs = [
  {
    question: "What file formats can I upload?",
    answer:
      "WeakLinks can support JSON traces, CSV workflow exports, plain text logs, and prompt/output samples. The goal is to make it easy to upload a workflow without requiring heavy setup.",
  },
  {
    question: "How does the analysis work?",
    answer:
      "WeakLinks reviews the uploaded workflow and identifies the highest-impact weak links across prompt quality, retrieval relevance, tool reliability, latency, cost, and output quality. It returns a ranked diagnosis with evidence and recommended fixes.",
  },
  {
    question: "Can I compare workflow runs?",
    answer:
      "Yes. You can compare a previous workflow run with a newer one to see whether the health score, latency, error rate, and overall workflow quality improved after changes.",
  },
  {
    question: "Is this a full observability platform?",
    answer:
      "No. WeakLinks is intentionally focused on expert-style workflow diagnosis and clear recommendations instead of becoming a complex telemetry dashboard.",
  },
  {
    question: "Who is WeakLinks built for?",
    answer:
      "It is designed for founders, PMs, AI engineers, and product teams shipping LLM apps, copilots, and agents who want fast answers about what is breaking their workflow.",
  },
  {
    question: "Do you offer team plans?",
    answer:
      "Yes. Team plans can include shared reports, comments, comparisons, version history, and more collaborative workflow analysis features.",
  },
];

export default function Faqs() {
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  return (
    <section id="faqs" className="section-spacing">
      <div className="section-container">
        <div className="grid border border-gray-200 lg:grid-cols-[0.42fr_0.58fr]">
          <div className="flex flex-col justify-between border-b border-gray-200 bg-[#f8f8f8] p-8 md:p-12 lg:min-h-[760px] lg:border-b-0 lg:border-r">
            <div>
              <h2 className="text-[44px] font-medium leading-[0.98] tracking-[-0.05em] text-black md:text-[58px]">
                Questions?
              </h2>
              <p className="mt-2 text-[44px] font-medium leading-[0.98] tracking-[-0.05em] text-gray-500 md:text-[58px]">
                We got answers.
              </p>
            </div>

            <div className="mt-14 max-w-[220px] border border-gray-200 bg-white p-5">
              <div className="h-12 w-12 bg-gradient-to-br from-cyan-200 via-orange-200 to-red-300" />
              <h3 className="mt-5 text-[16px] font-medium text-black">
                Need help?
              </h3>
              <p className="mt-2 text-[14px] leading-7 text-gray-500">
                Talk to our team and we’ll help you understand the right plan.
              </p>
              <button className="button-primary mt-5 w-full">
                Chat with Support
              </button>
            </div>
          </div>

          <div className="bg-white">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className="border-b border-gray-200 last:border-b-0"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-7 text-left md:px-8"
                  >
                    <span className="text-[18px] font-medium tracking-[-0.02em] text-black md:text-[20px]">
                      {faq.question}
                    </span>

                    <span className="shrink-0 text-black">
                      {isOpen ? (
                        <X className="h-5 w-5" />
                      ) : (
                        <Plus className="h-5 w-5" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-8 md:px-8">
                      <p className="max-w-3xl text-[16px] leading-8 text-gray-500">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}