import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rohit Sharma",
    role: "Software Engineer @ Google",
    review:
      "SkillZen completely changed my interview preparation. The AI mock interviews felt like real interviews and boosted my confidence.",
  },
  {
    name: "Priya Patel",
    role: "SDE @ Microsoft",
    review:
      "The resume analyzer helped me increase my ATS score from 62% to 94%. I received interview calls within weeks.",
  },
  {
    name: "Aditya Verma",
    role: "Frontend Developer @ Amazon",
    review:
      "The coding practice section is amazing. Solving company-level questions every day helped me crack Amazon.",
  },
];

function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#09090B] py-32">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-20 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-fuchsia-600/10 blur-[180px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="text-center">

          <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-5 py-2 text-sm font-medium text-violet-300">
            Testimonials
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Loved by
            <br />

            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-300 bg-clip-text text-transparent">
              Students Everywhere
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-zinc-400">
            Thousands of students trust SkillZen to prepare for placements and
            technical interviews.
          </p>

        </div>

        {/* Cards */}
        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-violet-500/40"
            >
              {/* Stars */}
              <div className="mb-6 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill="#FACC15"
                    className="text-yellow-400"
                  />
                ))}
              </div>

              <p className="leading-8 text-zinc-300">
                "{item.review}"
              </p>

              <div className="mt-8">
                <h3 className="text-xl font-bold text-white">
                  {item.name}
                </h3>

                <p className="text-zinc-400">
                  {item.role}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;