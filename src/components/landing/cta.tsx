export default function Cta() {
  return (
    <section id="cta" className="section-spacing">
      {/* Background strip */}
      <div className="mockup-blur border-y border-gray-200 px-4 py-10 md:px-6 md:py-14">
        <div className="section-container">
          {/* CTA card */}
          <div className="mx-auto max-w-[900px] border border-gray-200 bg-white px-6 py-12 text-center md:px-10 md:py-16">
            <h2 className="mx-auto max-w-[20ch] text-[34px] font-medium leading-[1.05] tracking-[-0.04em] text-black md:text-[48px]">
              Find the weakest parts of your AI workflow.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-8 text-gray-600">
              Upload a workflow, get a ranked diagnosis, and fix what actually matters.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#" className="button-primary">
                Analyze a workflow
              </a>

              <a href="#pricing" className="button-secondary">
                View pricing
              </a>
            </div>

            <p className="mt-5 text-[13px] text-gray-400">
              No setup required
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}