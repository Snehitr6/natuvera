import { useState } from "react";
import {
  Leaf,
  Building2,
  Factory,
  ShoppingBag,
  ArrowUpRight,
  X,
} from "lucide-react";

function Solutions() {
  const [selectedSolution, setSelectedSolution] = useState(null);

  const solutions = [
    {
      id: "01",
      title: "Climate & Sustainability",
      description:
        "Measure environmental performance and turn sustainability goals into measurable action.",
      icon: Leaf,
      details:
        "Track carbon emissions, energy usage, waste, and other sustainability metrics from one simple platform. Set goals, monitor progress, and create meaningful environmental reports for your organization.",
    },
    {
      id: "02",
      title: "Modern Workspaces",
      description:
        "Optimize workplace operations, resources, and collaboration from one powerful platform.",
      icon: Building2,
      details:
        "Manage workplace resources, team collaboration, office operations, and workspace performance with a centralized platform designed for modern teams.",
    },
    {
      id: "03",
      title: "Smart Operations",
      description:
        "Simplify complex workflows and improve efficiency across your organization.",
      icon: Factory,
      details:
        "Automate repetitive processes, monitor operational performance, and give your team the tools they need to work faster and make better decisions.",
    },
    {
      id: "04",
      title: "Responsible Commerce",
      description:
        "Build better customer experiences while monitoring operational impact.",
      icon: ShoppingBag,
      details:
        "Create smarter commerce operations while keeping sustainability and customer experience at the center of your business. Monitor performance and improve your impact.",
    },
  ];

  return (
    <>
      <section
        id="solutions"
        className="bg-white py-14 sm:py-20 lg:py-24"
      >
        <div className="container-custom">

          {/* HEADER */}
          <div className="max-w-2xl">

            <p className="text-xs font-bold uppercase tracking-[3px] text-[#60945a]">
              Solutions
            </p>

            <h2 className="mt-2 text-3xl font-bold leading-tight text-[#123d25] sm:text-4xl lg:text-5xl">
              One platform.
              <span className="text-[#43834a]">
                {" "}Many possibilities.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#66786a] sm:text-base">
              Flexible tools designed for businesses that want to
              improve performance without compromising their
              values.
            </p>
          </div>

          {/* SOLUTION CARDS */}
          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2">

            {solutions.map((solution) => {
              const Icon = solution.icon;

              return (
                <div
                  key={solution.id}
                  className="group relative overflow-hidden rounded-[24px] border border-[#dcebd8] bg-[#f1f8ed] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6"
                >

                  {/* DECORATIVE CIRCLE */}
                  <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/50" />

                  {/* NUMBER */}
                  <span className="absolute right-5 top-5 text-sm font-bold text-[#86a889]">
                    {solution.id}
                  </span>

                  {/* ICON */}
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#397440] shadow-sm">
                    <Icon size={21} />
                  </div>

                  {/* CONTENT */}
                  <div className="relative mt-5">

                    <h3 className="text-xl font-bold leading-tight text-[#123d25]">
                      {solution.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#617363]">
                      {solution.description}
                    </p>

                    {/* BUTTON */}
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedSolution(solution)
                      }
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#28703b] transition hover:gap-3"
                    >
                      Discover solution
                      <ArrowUpRight size={16} />
                    </button>

                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* =========================
          MODAL
      ========================= */}

      {selectedSolution && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#092516]/60 px-4 backdrop-blur-sm"
          onClick={() => setSelectedSolution(null)}
        >

          <div
            className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >

            {/* CLOSE */}
            <button
              type="button"
              onClick={() => setSelectedSolution(null)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#edf5e9] text-[#315d39] transition hover:bg-[#dcebd8]"
              aria-label="Close"
            >
              <X size={18} />
            </button>

            {/* ICON */}
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e5f2df] text-[#397440]">
              {(() => {
                const Icon = selectedSolution.icon;
                return <Icon size={25} />;
              })()}
            </div>

            {/* TITLE */}
            <h3 className="mt-5 pr-8 text-2xl font-bold text-[#123d25]">
              {selectedSolution.title}
            </h3>

            {/* DESCRIPTION */}
            <p className="mt-3 text-sm leading-7 text-[#647668]">
              {selectedSolution.details}
            </p>

            {/* FEATURES */}
            <div className="mt-6 space-y-3">

              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e5f2df] text-[#397440]">
                  ✓
                </span>

                <span className="text-sm font-medium text-[#31583a]">
                  Simple and powerful tools
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e5f2df] text-[#397440]">
                  ✓
                </span>

                <span className="text-sm font-medium text-[#31583a]">
                  Real-time performance insights
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e5f2df] text-[#397440]">
                  ✓
                </span>

                <span className="text-sm font-medium text-[#31583a]">
                  Built for sustainable growth
                </span>
              </div>

            </div>

            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={() => setSelectedSolution(null)}
              className="mt-7 flex h-11 w-full items-center justify-center rounded-full bg-[#246337] text-sm font-semibold text-white transition hover:bg-[#174b28]"
            >
              Close
            </button>

          </div>
        </div>
      )}
    </>
  );
}

export default Solutions;