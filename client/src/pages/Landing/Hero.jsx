import { Link } from "react-router-dom";
function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#09090B]">
      {/* ================= Background Glow ================= */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-280px] h-[900px] w-[900px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[180px]" />

        <div className="absolute left-[-180px] top-52 h-[450px] w-[450px] rounded-full bg-fuchsia-500/10 blur-[170px]" />

        <div className="absolute right-[-180px] top-52 h-[450px] w-[450px] rounded-full bg-sky-400/10 blur-[170px]" />
      </div>

      {/* ================= Hero Content ================= */}
      <div className="mx-auto flex h-screen max-w-7xl items-center justify-center px-6 pt-20">
        <div className="w-full text-center">
          {/* Badge */}
          <div className="inline-flex items-center rounded-full border border-violet-500/20 bg-violet-500/10 px-6 py-2 text-sm font-medium text-violet-300 backdrop-blur-xl">
            🚀 AI Powered Placement Preparation Platform
          </div>

          {/* Heading */}
          <h1 className="mx-auto mt-10 max-w-6xl text-center font-black leading-[0.92] tracking-[-0.04em] text-white text-5xl md:text-[5rem] lg:text-[5.8rem]">
            Crack Your Dream Job
            <br />

            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-300 bg-clip-text text-transparent">
              with SkillZen
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-zinc-400 md:text-xl">
            Practice AI interviews, improve your resume, solve coding
            challenges, and become placement ready using one modern AI
            platform.
          </p>

          {/* Buttons */}
          <div className="mt-12 flex flex-wrap justify-center gap-5">
            <Link
              to="/login"
              className="rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 px-8 py-4 text-lg font-semibold text-white shadow-[0_0_12px_rgba(168,85,247,0.18)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(168,85,247,0.28)]"
            >
              Get Started →
            </Link>

            {/* <button className="rounded-2xl border border-zinc-700 bg-zinc-900/60 px-8 py-4 text-lg font-semibold text-white transition duration-300 hover:border-violet-500 hover:bg-zinc-900">
              ▶ Watch Demo
            </button> */}
          </div>

          {/* Scroll */}
          <div className="mt-20 animate-bounce text-2xl text-zinc-500">
            ↓
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;