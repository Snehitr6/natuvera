import {
  Star,
  Quote,
} from "lucide-react";

const testimonials = [
  {
    name: "Maya Rodriguez",
    role: "Operations Director",
    company: "GreenWorks",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    text:
      "Natuvera completely changed how our team manages daily operations. Everything is simpler, clearer, and more measurable.",
  },
  {
    name: "Daniel Chen",
    role: "Founder",
    company: "Terra Labs",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    text:
      "We wanted a SaaS platform that matched our sustainability values. Natuvera gave us exactly that without sacrificing performance.",
  },
  {
    name: "Sophia Williams",
    role: "Growth Manager",
    company: "Bloom Co.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    text:
      "The analytics and automation tools save our team hours every week. It is now one of the most important tools in our stack.",
  },
];

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-padding bg-[#f6faf4]"
    >
      <div className="container-custom">

        <div className="mx-auto max-w-2xl text-center">

          <span className="text-xs font-bold uppercase tracking-[3px] text-[#60945a]">
            Testimonials
          </span>

          <h2 className="mt-3 text-3xl font-bold text-[#183b26] sm:text-4xl">
            Loved by teams
            <span className="block text-gradient">
              everywhere.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[#6b7d6e]">
            See why growing teams choose Natuvera to simplify
            their operations and build a better future.
          </p>

        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">

          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="card-hover rounded-3xl border border-[#e1ebde] bg-white p-5 sm:p-6"
            >

              <div className="flex items-center justify-between">

                <Quote
                  size={28}
                  className="text-[#a6c89b]"
                  fill="currentColor"
                />

                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={14}
                      className="fill-[#e2a940] text-[#e2a940]"
                    />
                  ))}
                </div>

              </div>

              <p className="mt-5 text-sm leading-7 text-[#627465]">
                "{testimonial.text}"
              </p>

              <div className="mt-6 flex items-center gap-3">

                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="h-11 w-11 rounded-full object-cover"
                />

                <div>
                  <h3 className="text-sm font-bold text-[#294d31]">
                    {testimonial.name}
                  </h3>

                  <p className="mt-0.5 text-xs text-[#7b8b7d]">
                    {testimonial.role} · {testimonial.company}
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Testimonials;