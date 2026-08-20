import {
  Check,
  Target,
  Leaf,
} from "lucide-react";

const benefits = [
  "Reduce operational costs",
  "Track sustainability performance",
  "Improve team productivity",
  "Make data-driven decisions",
];

function About() {
  return (
    <section
      id="about"
      className="section-padding bg-[#f2f8ef]"
    >
      <div className="container-custom">

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* IMAGE */}

          <div className="relative order-2 lg:order-1">

            <div className="absolute -left-6 -top-6 h-28 w-28 rounded-3xl bg-[#d9edcf]" />

            <div className="relative overflow-hidden rounded-[30px] border-[7px] border-white bg-white shadow-[0_20px_50px_rgba(35,80,40,0.12)]">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85"
                alt="Modern green workspace"
                className="h-[340px] w-full object-cover sm:h-[420px]"
              />
            </div>

            <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e4f2df] text-[#397440]">
                <Leaf size={20} />
              </div>

              <div>
                <p className="text-[10px] text-[#718174]">
                  Resources saved
                </p>

                <p className="text-lg font-bold text-[#245d32]">
                  36.8%
                </p>
              </div>
            </div>
          </div>


          {/* CONTENT */}

          <div className="order-1 lg:order-2">

            <span className="text-xs font-bold uppercase tracking-[3px] text-[#60945a]">
              Why Natuvera
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[#183b26] sm:text-4xl">
              Technology that works
              <span className="block text-gradient">
                with nature.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#687b6b] sm:text-base">
              We believe business growth and environmental
              responsibility should work together. Natuvera
              gives modern teams the tools they need to build
              efficient, responsible, and scalable businesses.
            </p>

            <div className="mt-6 space-y-3">

              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-3"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#dcefd4] text-[#397440]">
                    <Check size={15} />
                  </span>

                  <span className="text-sm font-medium text-[#294b31]">
                    {benefit}
                  </span>
                </div>
              ))}

            </div>

            <div className="mt-7 flex items-center gap-3 rounded-2xl border border-[#dce9d8] bg-white p-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#245d32] text-white">
                <Target size={19} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#294b31]">
                  Built for meaningful growth
                </p>

                <p className="text-xs text-[#788779]">
                  Better systems. Better decisions. Better impact.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;