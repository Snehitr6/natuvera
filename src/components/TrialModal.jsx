import { useState } from "react";
import {
  X,
  Leaf,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

function TrialModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-[#071d11]/70 px-4 py-6 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative my-auto w-full max-w-md overflow-hidden rounded-[28px] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >

        {/* TOP DECORATION */}
        <div className="absolute left-0 right-0 top-0 h-1.5 bg-[#5f9b58]" />

        {/* CLOSE */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#f0f6ed] text-[#315c38] transition hover:bg-[#dfedd9]"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className="p-6 sm:p-8">

          {!submitted ? (
            <>
              {/* ICON */}
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e4f1df] text-[#397440]">
                <Leaf size={26} />
              </div>

              {/* HEADING */}
              <h2 className="mt-5 pr-8 text-2xl font-bold leading-tight text-[#123d25] sm:text-3xl">
                Start your free trial
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#6a796d]">
                Get everything you need to build smarter,
                more sustainable operations.
              </p>

              {/* FORM */}
              <form
                onSubmit={handleSubmit}
                className="mt-6"
              >

                {/* NAME */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#31583a]">
                    Full Name
                  </label>

                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    className="h-11 w-full rounded-xl border border-[#d8e6d4] bg-[#fcfefb] px-4 text-sm text-[#183b26] outline-none transition placeholder:text-[#a1afa4] focus:border-[#61955b] focus:ring-2 focus:ring-[#dcebd7]"
                  />
                </div>

                {/* EMAIL */}
                <div className="mt-4">
                  <label className="mb-1.5 block text-xs font-semibold text-[#31583a]">
                    Work Email
                  </label>

                  <input
                    type="email"
                    required
                    placeholder="john@company.com"
                    className="h-11 w-full rounded-xl border border-[#d8e6d4] bg-[#fcfefb] px-4 text-sm text-[#183b26] outline-none transition placeholder:text-[#a1afa4] focus:border-[#61955b] focus:ring-2 focus:ring-[#dcebd7]"
                  />
                </div>

                {/* COMPANY */}
                <div className="mt-4">
                  <label className="mb-1.5 block text-xs font-semibold text-[#31583a]">
                    Company
                  </label>

                  <input
                    type="text"
                    required
                    placeholder="Your company"
                    className="h-11 w-full rounded-xl border border-[#d8e6d4] bg-[#fcfefb] px-4 text-sm text-[#183b26] outline-none transition placeholder:text-[#a1afa4] focus:border-[#61955b] focus:ring-2 focus:ring-[#dcebd7]"
                  />
                </div>

                {/* TEAM SIZE */}
                <div className="mt-4">
                  <label className="mb-1.5 block text-xs font-semibold text-[#31583a]">
                    Team Size
                  </label>

                  <select
                    required
                    defaultValue=""
                    className="h-11 w-full rounded-xl border border-[#d8e6d4] bg-[#fcfefb] px-4 text-sm text-[#183b26] outline-none transition focus:border-[#61955b] focus:ring-2 focus:ring-[#dcebd7]"
                  >
                    <option value="" disabled>
                      Select team size
                    </option>
                    <option>1 - 10 employees</option>
                    <option>11 - 50 employees</option>
                    <option>51 - 200 employees</option>
                    <option>201 - 500 employees</option>
                    <option>500+ employees</option>
                  </select>
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#246337] text-sm font-bold text-white shadow-sm transition hover:bg-[#174b28] hover:shadow-md"
                >
                  Start Free Trial
                  <ArrowRight size={18} />
                </button>

                {/* TRUST */}
                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#748477]">
                  <ShieldCheck
                    size={15}
                    className="text-[#5b9255]"
                  />
                  No credit card required
                </div>

              </form>
            </>
          ) : (
            /* SUCCESS */
            <div className="py-8 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e4f1df] text-[#397440]">
                <CheckCircle2 size={34} />
              </div>

              <h2 className="mt-5 text-2xl font-bold text-[#123d25]">
                You're all set!
              </h2>

              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#69796d]">
                Your free trial request has been received.
                Our team will get in touch with you shortly.
              </p>

              <div className="mt-6 rounded-2xl bg-[#f1f8ed] px-4 py-3 text-xs font-medium text-[#397440]">
                Welcome to Natuvera 🌱
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="mt-6 w-full rounded-full bg-[#246337] py-3 text-sm font-semibold text-white transition hover:bg-[#174b28]"
              >
                Continue to Natuvera
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default TrialModal;