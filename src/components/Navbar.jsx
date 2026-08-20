import { useState } from "react";
import {
  Menu,
  X,
  Leaf,
  ArrowRight,
} from "lucide-react";

import TrialModal from "./TrialModal";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [trialOpen, setTrialOpen] = useState(false);

  const links = [
    {
      name: "Home",
      href: "#home",
    },
    {
      name: "Features",
      href: "#features",
    },
    {
      name: "Solutions",
      href: "#solutions",
    },
    {
      name: "About",
      href: "#about",
    },
    {
      name: "Contact",
      href: "#contact",
    },
  ];

  const handleLink = () => {
    setMenuOpen(false);
  };

  const openTrial = () => {
    setMenuOpen(false);
    setTrialOpen(true);
  };

  const closeTrial = () => {
    setTrialOpen(false);
  };

  return (
    <>
      {/* =========================================
          FIXED NAVBAR
      ========================================= */}

      <header className="fixed left-0 right-0 top-0 z-[100] border-b border-[#e3ebdf] bg-white/95 shadow-sm backdrop-blur-md">

        <div className="container-custom">

          <div className="flex h-[72px] items-center justify-between">

            {/* =================================
                LOGO
            ================================= */}

            <a
              href="#home"
              onClick={handleLink}
              className="flex items-center gap-3"
            >

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#246337] text-white">
                <Leaf size={22} />
              </div>

              <div>
                <p className="text-lg font-bold leading-none text-[#123d25]">
                  Natuvera
                </p>

                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[2px] text-[#6c8b70]">
                  Sustainable SaaS
                </p>
              </div>

            </a>

            {/* =================================
                DESKTOP NAVIGATION
            ================================= */}

            <nav className="hidden items-center gap-7 md:flex">

              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={handleLink}
                  className="relative text-sm font-medium text-[#526759] transition hover:text-[#246337]"
                >
                  {link.name}
                </a>
              ))}

            </nav>

            {/* =================================
                DESKTOP GET STARTED
            ================================= */}

            <button
              type="button"
              onClick={openTrial}
              className="hidden items-center gap-2 rounded-full bg-[#246337] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-[#174b28] hover:shadow-md md:inline-flex"
            >
              Get Started

              <ArrowRight size={16} />
            </button>

            {/* =================================
                MOBILE MENU BUTTON
            ================================= */}

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf6e9] text-[#246337] transition hover:bg-[#dfeeda] md:hidden"
              aria-label="Toggle menu"
            >

              {menuOpen ? (
                <X size={22} />
              ) : (
                <Menu size={22} />
              )}

            </button>

          </div>

          {/* =================================
              MOBILE MENU
          ================================= */}

          {menuOpen && (
            <div className="border-t border-[#e3ebdf] bg-white py-4 md:hidden">

              <nav className="flex flex-col gap-1">

                {links.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={handleLink}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-[#35563d] transition hover:bg-[#edf6e9] hover:text-[#246337]"
                  >
                    {link.name}
                  </a>
                ))}

              </nav>

              {/* MOBILE GET STARTED */}

              <button
                type="button"
                onClick={openTrial}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#246337] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#174b28]"
              >
                Get Started

                <ArrowRight size={16} />
              </button>

            </div>
          )}

        </div>

      </header>

      {/* =========================================
          SPACE FOR FIXED NAVBAR
      ========================================= */}

      <div className="h-[72px]" />

      {/* =========================================
          FREE TRIAL MODAL
      ========================================= */}

      <TrialModal
        isOpen={trialOpen}
        onClose={closeTrial}
      />
    </>
  );
}

export default Navbar;