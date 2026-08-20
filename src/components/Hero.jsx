import { useState } from "react";
import {
  ArrowRight,
  Play,
  CheckCircle2,
  Leaf,
  Sparkles,
} from "lucide-react";

import TrialModal from "./TrialModal";

function Hero() {
  const [trialOpen, setTrialOpen] = useState(false);

  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden bg-[#eef8e8]"
      >

        {/* =================================
            BACKGROUND FLOATING SHAPES
        ================================= */}

        <div className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-[#d9edcf] opacity-70 soft-glow" />

        <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#dcefd5] opacity-60 soft-glow" />

        {/* Small floating circles */}

        <div className="float-small pointer-events-none absolute left-[7%] top-32 hidden h-5 w-5 rounded-full bg-[#82b477]/40 sm:block" />

        <div className="float-slow pointer-events-none absolute right-[9%] top-28 hidden h-8 w-8 rounded-full border-2 border-[#78a96c]/30 lg:block" />

        <div className="pulse-soft pointer-events-none absolute bottom-28 left-[43%] hidden h-4 w-4 rounded-full bg-[#9bc98d]/50 lg:block" />

        {/* Floating leaf */}

        <div className="leaf-float pointer-events-none absolute right-[4%] top-[45%] hidden text-[#6ba060]/30 lg:block">
          <Leaf size={38} />
        </div>

        <div className="container-custom relative">

          <div className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">

            {/* =================================
                LEFT CONTENT
            ================================= */}

            <div>

              {/* Badge */}

              <div className="inline-flex items-center gap-2 rounded-full border border-[#cce1c4] bg-white/80 px-3 py-1.5 text-xs font-medium text-[#397440] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#62a255]" />

                Sustainable SaaS for modern teams
              </div>

              {/* Heading */}

              <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] tracking-tight text-[#123d25] sm:text-6xl lg:text-7xl">

                Grow your
                <br />

                business
                <br />

                <span className="text-gradient">
                  naturally.
                </span>

              </h1>

              {/* Description */}

              <p className="mt-5 max-w-xl text-base leading-7 text-[#627568] sm:text-lg">
                Natuvera is a modern SaaS platform designed
                to help sustainable businesses manage
                operations, improve productivity, and create
                a greener future.
              </p>

              {/* =================================
                  BUTTONS
              ================================= */}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">

                {/* START TRIAL */}

                <button
                  type="button"
                  onClick={() => setTrialOpen(true)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#246337] px-6 text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-[#174b28] hover:shadow-md"
                >
                  Start Free Trial

                  <ArrowRight size={18} />
                </button>

                {/* EXPLORE */}

                <a
                  href="#features"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#c9ddc3] bg-white px-6 text-sm font-semibold text-[#2c6138] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-[#edf6e9] hover:shadow-md"
                >
                  <Play
                    size={16}
                    fill="currentColor"
                  />

                  Explore Platform
                </a>

              </div>

              {/* =================================
                  BENEFITS
              ================================= */}

              <div className="mt-5 grid grid-cols-1 gap-2 text-sm text-[#607365] sm:grid-cols-3">

                <div className="flex items-center gap-2">
                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-[#4d944f]"
                  />

                  14-day free trial
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-[#4d944f]"
                  />

                  No credit card
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-[#4d944f]"
                  />

                  Easy setup
                </div>

              </div>

              {/* Small trust message */}

              <div className="mt-6 flex items-center gap-2 text-xs text-[#769078]">
                <Sparkles
                  size={14}
                  className="text-[#6b9c60]"
                />

                Trusted by growing sustainable teams
              </div>

            </div>

            {/* =================================
                RIGHT IMAGE
            ================================= */}

            <div className="relative">

              {/* Decorative circle */}

              <div className="soft-glow pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-[#cce6c2]" />

              {/* IMAGE */}

              <div className="relative overflow-hidden rounded-[30px] border-[8px] border-white bg-[#dcebd7] shadow-xl">

                <img
                  src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85"
                  alt="Modern sustainable workspace"
                  className="h-[380px] w-full object-cover sm:h-[480px]"
                />

              </div>

              {/* =================================
                  FLOATING RESOURCES CARD
              ================================= */}

              <div className="float-slow absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-[#e2ebdf] bg-white px-5 py-3 shadow-xl sm:right-6">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e5f2df] text-[#397440]">
                  <Leaf size={20} />
                </div>

                <div>

                  <p className="text-xs text-[#748477]">
                    Resources saved
                  </p>

                  <p className="text-xl font-bold text-[#246337]">
                    36.8%
                  </p>

                </div>

              </div>

              {/* =================================
                  FLOATING MINI CARD
              ================================= */}

              <div className="float-small absolute -left-5 top-12 hidden rounded-2xl border border-[#e2ebdf] bg-white px-4 py-3 shadow-lg sm:block">

                <div className="flex items-center gap-2">

                  <div className="h-2.5 w-2.5 rounded-full bg-[#65a75b]" />

                  <span className="text-xs font-semibold text-[#31583a]">
                    Sustainable
                  </span>

                </div>

                <p className="mt-1 text-xs text-[#7b887e]">
                  Operations optimized
                </p>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =================================
          TRIAL MODAL
      ================================= */}

      <TrialModal
        isOpen={trialOpen}
        onClose={() => setTrialOpen(false)}
      />
    </>
  );
}

export default Hero;