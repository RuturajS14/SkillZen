import {
  Bot,
  Video,
  Mic,
  MessageSquare,
  BarChart3,
  Play,
} from "lucide-react";

function InterviewShowcase() {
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
            AI Mock Interview
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Practice Interviews
            <br />
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-300 bg-clip-text text-transparent">
              Like Real Companies
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-zinc-400">
            Experience AI-powered interviews with live questions, instant
            feedback, transcripts, and performance scoring.
          </p>
        </div>

        {/* Interview UI */}
        <div className="mt-20 grid gap-8 lg:grid-cols-2">

          {/* Webcam */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Video className="text-violet-400" size={22} />
                <span className="font-semibold text-white">
                  Candidate Camera
                </span>
              </div>

              <div className="rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
                LIVE
              </div>
            </div>

            <div className="flex h-[360px] items-center justify-center rounded-2xl border border-dashed border-zinc-700 bg-zinc-900">
              <Video size={70} className="text-zinc-600" />
            </div>

            <div className="mt-6 flex justify-center gap-4">
              <button className="rounded-xl bg-violet-600 p-3 text-white hover:bg-violet-500 transition">
                <Mic size={20} />
              </button>

              <button className="rounded-xl bg-fuchsia-600 p-3 text-white hover:bg-fuchsia-500 transition">
                <Play size={20} />
              </button>
            </div>
          </div>

          {/* AI Panel */}
          <div className="space-y-6">

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <Bot className="text-violet-400" />
                <h3 className="text-xl font-bold text-white">
                  AI Interviewer
                </h3>
              </div>

              <p className="mt-6 rounded-2xl bg-zinc-900 p-5 text-zinc-300">
                "Tell me about yourself and explain one challenging MERN
                project you have worked on."
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <div className="mb-4 flex items-center gap-3">
                <MessageSquare className="text-violet-400" />
                <h3 className="text-xl font-bold text-white">
                  Live Transcript
                </h3>
              </div>

              <p className="text-zinc-400">
                <span className="font-semibold text-violet-400">You:</span>{" "}
                I am a MERN Stack Developer passionate about building scalable
                web applications...
              </p>

              <p className="mt-4 text-zinc-400">
                <span className="font-semibold text-pink-400">AI:</span>{" "}
                Excellent! Can you explain React Hooks and why they are useful?
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <div className="mb-5 flex items-center gap-3">
                <BarChart3 className="text-violet-400" />
                <h3 className="text-xl font-bold text-white">
                  Performance Score
                </h3>
              </div>

              <div className="h-4 rounded-full bg-zinc-800">
                <div className="h-4 w-[92%] rounded-full bg-gradient-to-r from-violet-500 to-pink-500"></div>
              </div>

              <div className="mt-3 flex justify-between">
                <span className="text-zinc-400">Overall Score</span>
                <span className="font-bold text-green-400">92%</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default InterviewShowcase;