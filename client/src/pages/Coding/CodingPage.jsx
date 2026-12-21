import React from "react";
import A2ZRoadmap from "./A2ZRoadmap";

const CodingPage = () => {
  return (
    <div className="min-h-screen bg-zinc-950 px-6 py-8 text-white">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-violet-400">
            SkillZen Coding Practice
          </p>

          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Striver A2Z DSA Sheet
          </h1>

          <p className="mt-3 max-w-2xl text-zinc-400">
            Follow the complete Striver A2Z DSA roadmap and
            track your progress topic by topic.
          </p>
        </div>

        {/* Striver A2Z Roadmap */}
        <A2ZRoadmap />

      </div>
    </div>
  );
};

export default CodingPage;