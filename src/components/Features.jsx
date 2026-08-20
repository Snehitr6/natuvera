import { useState } from "react";
import {
  BarChart3,
  Leaf,
  ShieldCheck,
  Users,
  Zap,
  Globe2,
  X,
} from "lucide-react";

function Features() {
  const [selectedFeature, setSelectedFeature] = useState(null);

  const features = [
    {
      icon: BarChart3,
      title: "Smart Analytics",
      description:
        "Turn your business data into clear insights and make better decisions faster.",
      details:
        "Get real-time dashboards, performance reports, trends, and actionable insights that help your team understand exactly what is happening across your business.",
    },
    {
      icon: Leaf,
      title: "Eco Intelligence",
      description:
        "Track sustainability goals and understand your environmental impact.",
      details:
        "Monitor sustainability metrics, resource usage, environmental performance, and progress toward your company's sustainability goals.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Platform",
      description:
        "Enterprise-grade security keeps your business information protected.",
      details:
        "Protect your organization's information with secure access controls, reliable infrastructure, and modern security practices.",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description:
        "Bring your entire team together with simple and powerful workflows.",
      details:
        "Keep teams connected with shared workflows, centralized information, task management, and simple collaboration tools.",
    },
    {
      icon: Zap,
      title: "Smart Automations",
      description:
        "Automate repetitive work and give your team more time to focus.",
      details:
        "Automate repetitive processes and workflows so your team can spend more time on important work and strategic decisions.",
    },
    {
      icon: Globe2,
      title: "Global Ready",
      description:
        "Manage sustainable operations across teams, locations, and markets.",
      details:
        "Scale your operations across locations and markets while maintaining consistent processes and visibility.",
    },
  ];

  return (
    <>
      <section
        id="features"
        className="bg-white py-14 sm:py-20 lg:py-24"
      >
        <div className="container-custom">

          <div className="mx-auto max-w-2xl text-center">

            <p className="text-xs font-bold uppercase tracking-[3px] text-[#60945a]">
              Powerful Features
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#123d25] sm:text-4xl lg:text-5xl">
              Everything you need to{" "}
              <span className="text-gradient">
                grow better
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#68786c] sm:text-base">
              One intelligent platform that helps your team
              operate efficiently while building a more
              sustainable business.
            </p>

          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-3xl border border-[#dcebd8] bg-[#fbfdf9] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6"
                >

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e5f2df] text-[#397440]">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-[#123d25]">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#66786a]">
                    {feature.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedFeature(feature)}
                    className="mt-4 text-sm font-semibold text-[#28703b] hover:text-[#174b28]"
                  >
                    Learn more →
                  </button>

                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* FEATURE MODAL */}
      {selectedFeature && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#092516]/60 px-4 backdrop-blur-sm"
          onClick={() => setSelectedFeature(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              onClick={() => setSelectedFeature(null)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#edf5e9]"
            >
              <X size={18} />
            </button>

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e5f2df] text-[#397440]">
              <selectedFeature.icon size={25} />
            </div>

            <h3 className="mt-5 text-2xl font-bold text-[#123d25]">
              {selectedFeature.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#647668]">
              {selectedFeature.details}
            </p>

            <button
              type="button"
              onClick={() => setSelectedFeature(null)}
              className="mt-7 w-full rounded-full bg-[#246337] py-3 text-sm font-semibold text-white"
            >
              Close
            </button>

          </div>
        </div>
      )}
    </>
  );
}

export default Features;