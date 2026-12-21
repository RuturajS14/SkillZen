import React, { useEffect, useState } from "react";
import ProblemCard from "./ProblemCard";
import { getProblems } from "../../services/problemService";

const ProblemList = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        setLoading(true);

        const data = await getProblems();

        setProblems(data.problems || []);
      } catch (error) {
        console.error("Fetch Problems Error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load coding problems."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProblems();
  }, []);

  if (loading) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 text-center text-zinc-400">
        Loading coding problems...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-center text-red-400">
        {error}
      </div>
    );
  }

  if (problems.length === 0) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 text-center text-zinc-400">
        No coding problems available.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {problems.map((problem, index) => (
        <ProblemCard
          key={problem._id}
          problem={{
            ...problem,
            id: index + 1,
          }}
        />
      ))}
    </div>
  );
};

export default ProblemList;