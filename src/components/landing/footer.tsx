import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 py-12">
      <div className="section-container">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="text-[18px] font-medium tracking-[-0.03em]">WeakLinks</span>
            </div>

            <p className="mt-5 max-w-xs text-[14px] leading-7 text-gray-600">
              An AI workflow auditor that helps teams find the biggest failure
              points in their AI apps and fix them faster.
            </p>
          </div>

          <div>
            <p className="text-[14px] font-medium text-black">Product</p>
            <div className="mt-4 space-y-3 text-[14px] text-gray-600">
              <a href="#features" className="block hover:text-black">Features</a>
              <a href="#pricing" className="block hover:text-black">Pricing</a>
            </div>
          </div>

          <div>
            <p className="text-[14px] font-medium text-black">Resources</p>
            <div className="mt-4 space-y-3 text-[14px] text-gray-600">
              <a href="/docs" className="block hover:text-black">Docs</a>
            </div>
          </div>

          <div>
            <p className="text-[14px] font-medium text-black">Company</p>
            <div className="mt-4 space-y-3 text-[14px] text-gray-600">
              <a href="#" className="block hover:text-black">About</a>
              <a href="#" className="block hover:text-black">Contact</a>
            </div>
          </div>

          <div>
            <p className="text-[14px] font-medium text-black">Legal</p>
            <div className="mt-4 space-y-3 text-[14px] text-gray-600">
              <a href="#" className="block hover:text-black">Privacy</a>
              <a href="#" className="block hover:text-black">Terms</a>
              <a href="#" className="block hover:text-black">Security</a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-200 pt-6 text-[13px] text-gray-500">
          © 2026 WeakLinks. All rights reserved.
        </div>
      </div>
    </footer>
  );
}