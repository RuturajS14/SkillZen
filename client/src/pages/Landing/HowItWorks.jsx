import {
  UserPlus,
  FileUp,
  Bot,
  Rocket,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Account",
    description:
      "Sign up for free and set your placement goals to begin your preparation journey.",
  },
  {
    number: "02",
    icon: FileUp,
    title: "Upload Resume",
    description:
      "Upload your resume and let SkillZen AI analyze and improve it for ATS.",
  },
  {
    number: "03",
    icon: Bot,
    title: "Practice with AI",
    description:
      "Take AI mock interviews and solve coding challenges with instant feedback.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Get Placement Ready",
    description:
      "Track your progress, improve your skills, and confidently crack your dream job.",
  },
];

function HowItWorks() {
  return (
    <section
      id="how"
      className="relative overflow-hidden bg-[#09090B] py-32"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-32 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[180px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="text-center">
          <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-5 py-2 text-sm font-medium text-violet-300">
            How It Works
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Crack Placements In
            <br />

            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-300 bg-clip-text text-transparent">
              4 Simple Steps
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-zinc-400">
            SkillZen guides you from resume building to AI interviews and
            coding practice—all in one platform.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={index}
                className="group relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-violet-500/40 hover:bg-white/[0.07]"
              >
                {/* Step Number */}
                <div className="text-6xl font-black text-white/10">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 shadow-[0_0_30px_rgba(168,85,247,.35)]">
                  <Icon className="text-white" size={30} />
                </div>

                {/* Title */}
                <h3 className="mt-8 text-2xl font-bold text-white">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-4 leading-7 text-zinc-400">
                  {step.description}
                </p>

                {/* Bottom */}
                <div className="mt-8 flex items-center gap-2 font-semibold text-violet-400 transition group-hover:text-white">
                  Next
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;