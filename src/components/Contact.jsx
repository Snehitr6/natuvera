import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
} from "lucide-react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section
      id="contact"
      className="bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">

          {/* LEFT */}
          <div>

            <p className="text-xs font-bold uppercase tracking-[3px] text-[#60945a]">
              Contact Us
            </p>

            <h2 className="mt-2 text-3xl font-bold leading-tight text-[#123d25] sm:text-4xl">
              Let's build a greener
              <span className="block text-[#43834a]">
                future together.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-[#66786a] sm:text-base">
              Have questions about Natuvera? Our team would
              love to hear from you and help you find the right
              solution.
            </p>

            <div className="mt-6 space-y-3">

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e5f2df] text-[#397440]">
                  <Mail size={20} />
                </div>

                <div>
                  <p className="text-xs text-[#748477]">
                    Email
                  </p>

                  <p className="text-sm font-semibold text-[#145c32]">
                    hello@natuvera.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e5f2df] text-[#397440]">
                  <Phone size={20} />
                </div>

                <div>
                  <p className="text-xs text-[#748477]">
                    Phone
                  </p>

                  <p className="text-sm font-semibold text-[#145c32]">
                    +1 800 123 4567
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e5f2df] text-[#397440]">
                  <MapPin size={20} />
                </div>

                <div>
                  <p className="text-xs text-[#748477]">
                    Office
                  </p>

                  <p className="text-sm font-semibold text-[#145c32]">
                    Electroniccity, Bangalore, India
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* FORM */}
          <div>

            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#dce9d8] bg-[#fbfdf9] p-5 shadow-sm sm:p-7"
            >

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#31583a]">
                  First Name
                </label>

                <input
                  type="text"
                  required
                  placeholder="John"
                  className="h-11 w-full rounded-xl border border-[#d8e6d4] bg-white px-4 text-sm outline-none focus:border-[#61955b]"
                />
              </div>

              <div className="mt-4">
                <label className="mb-2 block text-xs font-semibold text-[#31583a]">
                  Last Name
                </label>

                <input
                  type="text"
                  required
                  placeholder="Doe"
                  className="h-11 w-full rounded-xl border border-[#d8e6d4] bg-white px-4 text-sm outline-none focus:border-[#61955b]"
                />
              </div>

              <div className="mt-4">
                <label className="mb-2 block text-xs font-semibold text-[#31583a]">
                  Email Address
                </label>

                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="h-11 w-full rounded-xl border border-[#d8e6d4] bg-white px-4 text-sm outline-none focus:border-[#61955b]"
                />
              </div>

              <div className="mt-4">
                <label className="mb-2 block text-xs font-semibold text-[#31583a]">
                  Message
                </label>

                <textarea
                  required
                  rows="5"
                  placeholder="Tell us how we can help..."
                  className="w-full resize-none rounded-xl border border-[#d8e6d4] bg-white px-4 py-3 text-sm outline-none focus:border-[#61955b]"
                />
              </div>

              <button
                type="submit"
                className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#246337] text-sm font-semibold text-white transition hover:bg-[#174b28]"
              >
                Send Message
                <span>→</span>
              </button>

              {submitted && (
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#e5f2df] px-4 py-3 text-sm font-medium text-[#28703b]">
                  <CheckCircle2 size={18} />
                  Message sent successfully!
                </div>
              )}

            </form>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;