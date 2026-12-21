import {
  Bot,
  Code2,
  FileText,
  BarChart3,
  Target,
  Rocket,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI Interview Practice",
    description:
      "Practice mock interviews with AI and receive instant feedback to improve your confidence.",
  },
  {
    icon: Code2,
    title: "Coding Challenges",
    description:
      "Solve real interview questions with an online code editor and detailed solutions.",
  },
  {
    icon: FileText,
    title: "Resume Analyzer",
    description:
      "Optimize your resume using AI suggestions and ATS compatibility checks.",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description:
      "Track your interview scores, coding progress, and improvement over time.",
  },
  {
    icon: Target,
    title: "Learning Roadmap",
    description:
      "Get a personalized roadmap based on your strengths, weaknesses, and goals.",
  },
  {
    icon: Rocket,
    title: "Placement Ready",
    description:
      "Prepare with aptitude tests, HR questions, and company-specific interview rounds.",
  },
];

function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-[#09090B] py-32"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-20 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[170px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="text-center">
          <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-5 py-2 text-sm font-medium text-violet-300">
            Features
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Everything You Need
            <br />
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-300 bg-clip-text text-transparent">
              To Crack Placements
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-zinc-400">
            SkillZen provides all the essential tools required to prepare for
            coding interviews, resume building, and placement success.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-violet-500/40 hover:bg-white/[0.07]"
              >
                {/* Icon */}
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 shadow-[0_0_30px_rgba(168,85,247,.35)]">
                  <Icon size={30} className="text-white" />
                </div>

                {/* Title */}
                <h3 className="mt-8 text-2xl font-bold text-white">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mt-4 leading-7 text-zinc-400">
                  {feature.description}
                </p>

                {/* Learn More */}
                <button className="mt-8 flex items-center gap-2 font-semibold text-violet-400 transition group-hover:text-white">
                  Learn More
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;