import {
  TrendingUp,
  Trophy,
  Brain,
  Code2,
  CheckCircle2,
} from "lucide-react";

function DashboardShowcase() {
  return (
    <section className="relative overflow-hidden bg-[#09090B] py-32">
      {/* Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-20 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[180px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="text-center">

          <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-5 py-2 text-sm font-medium text-violet-300">
            Dashboard Analytics
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Track Every Step
            <br />

            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-300 bg-clip-text text-transparent">
              Towards Your Dream Job
            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-zinc-400">
            Monitor interview scores, coding progress, resume performance,
            and placement readiness in one dashboard.
          </p>

        </div>

        {/* Dashboard */}

        <div className="mt-20 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

          {/* Top Cards */}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-2xl bg-zinc-900/70 p-6">
              <TrendingUp className="text-violet-400" size={34} />
              <h3 className="mt-4 text-3xl font-bold text-white">92%</h3>
              <p className="mt-2 text-zinc-400">
                Placement Readiness
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-900/70 p-6">
              <Brain className="text-pink-400" size={34} />
              <h3 className="mt-4 text-3xl font-bold text-white">34</h3>
              <p className="mt-2 text-zinc-400">
                AI Interviews
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-900/70 p-6">
              <Code2 className="text-cyan-400" size={34} />
              <h3 className="mt-4 text-3xl font-bold text-white">187</h3>
              <p className="mt-2 text-zinc-400">
                Problems Solved
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-900/70 p-6">
              <Trophy className="text-yellow-400" size={34} />
              <h3 className="mt-4 text-3xl font-bold text-white">12</h3>
              <p className="mt-2 text-zinc-400">
                Badges Earned
              </p>
            </div>

          </div>

          {/* Progress */}

          <div className="mt-10 grid gap-8 lg:grid-cols-2">

            <div className="rounded-2xl bg-zinc-900/70 p-6">

              <h3 className="text-xl font-bold text-white">
                Weekly Progress
              </h3>

              <div className="mt-8 space-y-6">

                <div>
                  <div className="mb-2 flex justify-between">
                    <span className="text-zinc-400">
                      Resume
                    </span>

                    <span className="text-white">95%</span>
                  </div>

                  <div className="h-3 rounded-full bg-zinc-800">
                    <div className="h-3 w-[95%] rounded-full bg-gradient-to-r from-violet-500 to-pink-500"></div>
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between">
                    <span className="text-zinc-400">
                      Coding
                    </span>

                    <span className="text-white">80%</span>
                  </div>

                  <div className="h-3 rounded-full bg-zinc-800">
                    <div className="h-3 w-[80%] rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"></div>
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between">
                    <span className="text-zinc-400">
                      Interviews
                    </span>

                    <span className="text-white">88%</span>
                  </div>

                  <div className="h-3 rounded-full bg-zinc-800">
                    <div className="h-3 w-[88%] rounded-full bg-gradient-to-r from-green-500 to-emerald-500"></div>
                  </div>
                </div>

              </div>

            </div>

            <div className="rounded-2xl bg-zinc-900/70 p-6">

              <h3 className="text-xl font-bold text-white">
                Recent Achievements
              </h3>

              <div className="mt-6 space-y-5">

                <div className="flex items-center gap-4">
                  <CheckCircle2 className="text-green-400" />
                  <p className="text-zinc-300">
                    Resume ATS Score improved to 92%
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <CheckCircle2 className="text-green-400" />
                  <p className="text-zinc-300">
                    Solved 187 coding challenges
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <CheckCircle2 className="text-green-400" />
                  <p className="text-zinc-300">
                    Completed 34 AI interviews
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <CheckCircle2 className="text-green-400" />
                  <p className="text-zinc-300">
                    Ready for Product-Based Companies
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default DashboardShowcase;