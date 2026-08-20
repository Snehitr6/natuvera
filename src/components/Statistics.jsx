import {
  Users,
  Globe2,
  TrendingUp,
  Trees,
} from "lucide-react";

function Statistics() {
  const stats = [
    {
      icon: Users,
      value: "18K+",
      label: "Active users",
    },
    {
      icon: Globe2,
      value: "42",
      label: "Countries reached",
    },
    {
      icon: TrendingUp,
      value: "96%",
      label: "Customer retention",
    },
    {
      icon: Trees,
      value: "2.4M",
      label: "Resources optimized",
    },
  ];

  return (
    <section
      id="impact"
      className="relative overflow-hidden bg-[#246337] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10" />

      <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#8fc67c]/10" />

      <div className="container-custom relative">

        {/* HEADER */}
        <div className="mx-auto max-w-3xl text-center">

          <p className="text-xs font-bold uppercase tracking-[4px] text-[#b9dfaa] sm:text-sm">
            Our Impact
          </p>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Growing with purpose
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
            Thousands of teams are already using Natuvera to
            create smarter and more sustainable operations.
          </p>

        </div>

        {/* STATISTICS */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-4 sm:mt-12 sm:gap-6 lg:grid-cols-4">

          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={index}
                className="group rounded-3xl border border-white/15 bg-white/10 p-5 text-center backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/15 sm:p-7"
              >

                {/* ICON */}
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#c7e8ba] transition duration-300 group-hover:bg-white/20">
                  <Icon size={23} />
                </div>

                {/* NUMBER */}
                <div className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </div>

                {/* LABEL */}
                <p className="mt-2 text-xs font-medium text-white/70 sm:text-sm">
                  {stat.label}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Statistics;