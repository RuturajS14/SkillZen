import { FileText, CheckCircle2, Sparkles } from "lucide-react";

function ResumeShowcase() {
  return (
    <section className="relative overflow-hidden bg-[#09090B] py-32">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-0 top-32 h-[650px] w-[650px] rounded-full bg-violet-600/10 blur-[180px]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2">

        {/* Left Side */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-violet-600 p-3">
              <FileText className="text-white" size={24} />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">
                Resume Analysis
              </h3>

              <p className="text-sm text-zinc-400">
                ATS Score Report
              </p>
            </div>
          </div>

          <div className="space-y-5">

            <div>
              <div className="mb-2 flex justify-between">
                <span className="text-zinc-400">ATS Score</span>
                <span className="font-semibold text-green-400">92%</span>
              </div>

              <div className="h-3 rounded-full bg-zinc-800">
                <div className="h-3 w-[92%] rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500" />
              </div>
            </div>

            <div className="rounded-2xl bg-zinc-900/70 p-5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-green-400" />
                <p className="text-zinc-300">
                  Strong technical skills detected
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-zinc-900/70 p-5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-green-400" />
                <p className="text-zinc-300">
                  ATS-friendly formatting
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-zinc-900/70 p-5">
              <div className="flex items-center gap-3">
                <Sparkles className="text-violet-400" />
                <p className="text-zinc-300">
                  AI recommends adding measurable achievements.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Right Side */}
        <div>

          <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-5 py-2 text-sm font-medium text-violet-300">
            Resume AI
          </span>

          <h2 className="mt-6 text-5xl font-black text-white">
            Build a Resume
            <br />

            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-300 bg-clip-text text-transparent">
              Recruiters Notice
            </span>
          </h2>

          <p className="mt-8 text-lg leading-8 text-zinc-400">
            Upload your resume and let AI instantly analyze ATS score,
            highlight weaknesses, and recommend improvements that help
            you stand out during placements.
          </p>

          <ul className="mt-10 space-y-5">

            <li className="flex items-center gap-3 text-zinc-300">
              <CheckCircle2 className="text-violet-400" />
              ATS Score Analysis
            </li>

            <li className="flex items-center gap-3 text-zinc-300">
              <CheckCircle2 className="text-violet-400" />
              AI Suggestions
            </li>

            <li className="flex items-center gap-3 text-zinc-300">
              <CheckCircle2 className="text-violet-400" />
              Keyword Optimization
            </li>

            <li className="flex items-center gap-3 text-zinc-300">
              <CheckCircle2 className="text-violet-400" />
              Resume Improvements
            </li>

          </ul>

          <button className="mt-12 rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 px-8 py-4 font-semibold text-white transition hover:scale-105">
            Analyze Resume →
          </button>

        </div>

      </div>
    </section>
  );
}

export default ResumeShowcase;