import { useState } from "react";
import {
  Leaf,
  Instagram,
  Linkedin,
  Twitter,
  Facebook,
  ArrowUp,
  ArrowRight,
} from "lucide-react";

function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);

    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  const backToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-[#092d1b] text-white">

      <div className="container-custom py-12 sm:py-16">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

          {/* BRAND */}
          <div>

            <a
              href="#home"
              className="inline-flex items-center gap-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#dcefd5] text-[#246337]">
                <Leaf size={22} />
              </div>

              <div>
                <p className="text-xl font-bold">
                  Natuvera
                </p>

                <p className="text-[9px] uppercase tracking-[2px] text-[#a9c6aa]">
                  Sustainable SaaS
                </p>
              </div>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-7 text-[#b8cbbd]">
              Helping ambitious businesses grow smarter,
              operate better, and build a more sustainable
              future.
            </p>

            <div className="mt-5 flex gap-2">

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#c6d8ca] hover:bg-[#dcefd5] hover:text-[#246337]"
              >
                <Instagram size={18} />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#c6d8ca] hover:bg-[#dcefd5] hover:text-[#246337]"
              >
                <Linkedin size={18} />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#c6d8ca] hover:bg-[#dcefd5] hover:text-[#246337]"
              >
                <Twitter size={18} />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#c6d8ca] hover:bg-[#dcefd5] hover:text-[#246337]"
              >
                <Facebook size={18} />
              </a>

            </div>

          </div>

          {/* LINKS */}
          <div>

            <h3 className="text-sm font-bold">
              Company
            </h3>

            <div className="mt-4 flex flex-col gap-3">

              <a
                href="#features"
                className="text-sm text-[#b8cbbd] hover:text-white"
              >
                Features
              </a>

              <a
                href="#solutions"
                className="text-sm text-[#b8cbbd] hover:text-white"
              >
                Solutions
              </a>

              <a
                href="#about"
                className="text-sm text-[#b8cbbd] hover:text-white"
              >
                About
              </a>

              <a
                href="#contact"
                className="text-sm text-[#b8cbbd] hover:text-white"
              >
                Contact
              </a>

            </div>

          </div>

          {/* NEWSLETTER */}
          <div>

            <h3 className="text-sm font-bold">
              Stay connected
            </h3>

            <p className="mt-3 text-sm leading-6 text-[#b8cbbd]">
              Get product updates and sustainability insights
              directly in your inbox.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="mt-4 flex overflow-hidden rounded-full bg-white/10"
            >

              <input
                type="email"
                required
                placeholder="Your email"
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder:text-[#9fb5a5] outline-none"
              />

              <button
                type="submit"
                className="flex w-14 items-center justify-center bg-[#7db65d] text-[#123d25] transition hover:bg-[#a4d18c]"
                aria-label="Subscribe"
              >
                <ArrowRight size={18} />
              </button>

            </form>

            {subscribed && (
              <p className="mt-3 text-xs text-[#b8dfac]">
                ✓ You're subscribed successfully!
              </p>
            )}

          </div>

        </div>

        {/* BOTTOM */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs text-[#8fa898]">
            © 2026 Natuvera. All rights reserved.
          </p>

          <button
            type="button"
            onClick={backToTop}
            className="inline-flex w-fit items-center gap-2 text-xs text-[#a9bcad] hover:text-white"
          >
            Back to top

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
              <ArrowUp size={15} />
            </span>
          </button>

        </div>

      </div>
    </footer>
  );
}

export default Footer;