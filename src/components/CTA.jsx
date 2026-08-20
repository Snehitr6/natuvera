import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Leaf,
} from "lucide-react";

import TrialModal from "./TrialModal";

function CTA() {
  const [trialOpen, setTrialOpen] = useState(false);

  return (
    <>
      <section className="bg-white px-4 py-10 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">

          <div className="relative overflow-hidden rounded-[30px] bg-[#246337] px-5 py-10 text-white shadow-lg sm:px-10 sm:py-14 lg:px-14">

            {/* DECORATION */}
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10" />

            <div className="pointer-events-none absolute -bottom-24 left-24 h-56 w-56 rounded-full bg-[#8bc477]/20" />

            <div className="relative max-w-2xl">

              {/* ICON */}
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                <Leaf size={24} />
              </div>

              {/* TITLE */}
              <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Ready to grow your
                <span className="text-[#b8e39f]">
                  {" "}business naturally?
                </span>
              </h2>

              {/* DESCRIPTION */}
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                Start your free trial today and discover a
                smarter way to manage your sustainable
                business.
              </p>

              {/* BENEFITS */}
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/90">

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} />
                  14-day free trial
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} />
                  No credit card
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} />
                  Cancel anytime
                </span>

              </div>

              {/* BUTTON */}
              <button
                type="button"
                onClick={() => setTrialOpen(true)}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#246337] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#edf7e9] hover:shadow-md"
              >
                Start Free Trial
                <ArrowRight size={18} />
              </button>

            </div>
          </div>

        </div>
      </section>

      {/* SAME TRIAL MODAL */}
      <TrialModal
        isOpen={trialOpen}
        onClose={() => setTrialOpen(false)}
      />
    </>
  );
}

export default CTA;