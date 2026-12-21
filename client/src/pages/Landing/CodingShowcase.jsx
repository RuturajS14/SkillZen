import { Code2, Play, CheckCircle2, Terminal } from "lucide-react";

function CodingShowcase() {
  return (
    <section className="relative overflow-hidden bg-[#09090B] py-32">

      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-0 top-20 h-[700px] w-[700px] rounded-full bg-violet-600/10 blur-[180px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="text-center">
          <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-5 py-2 text-sm font-medium text-violet-300">
            Coding Practice
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Solve Coding Problems
            <br />

            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-300 bg-clip-text text-transparent">
              Like Real Interviews
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-zinc-400">
            Practice DSA and interview questions with an integrated online
            compiler and instant test case evaluation.
          </p>
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-2">

          {/* Left */}

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

            <div className="flex items-center gap-3">
              <Code2 className="text-violet-400" />
              <h3 className="text-xl font-bold text-white">
                Problem Statement
              </h3>
            </div>

            <div className="mt-6 rounded-2xl bg-zinc-900 p-6">

              <h4 className="text-lg font-semibold text-white">
                Two Sum
              </h4>

              <p className="mt-4 leading-8 text-zinc-400">
                Given an array of integers nums and an integer target,
                return indices of the two numbers such that they add
                up to target.
              </p>

              <div className="mt-6 rounded-xl bg-black p-4 text-sm text-green-400">
                Input: nums = [2,7,11,15]
                <br />
                target = 9
                <br />
                Output: [0,1]
              </div>

            </div>

          </div>

          {/* Right */}

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-3">
                <Terminal className="text-violet-400" />
                <h3 className="text-xl font-bold text-white">
                  Online Compiler
                </h3>
              </div>

              <button className="rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-2 font-semibold text-white">
                <Play size={18} />
              </button>

            </div>

            <div className="mt-6 rounded-2xl bg-black p-6 font-mono text-sm leading-8 text-green-400">

{`function twoSum(nums,target){

 let map = new Map();

 for(let i=0;i<nums.length;i++){

   let diff = target-nums[i];

   if(map.has(diff))
      return [map.get(diff),i];

   map.set(nums[i],i);

 }

}`}

            </div>

            <div className="mt-6 rounded-xl bg-zinc-900 p-5">

              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-green-400" />
                <span className="font-semibold text-white">
                  All Test Cases Passed
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default CodingShowcase;