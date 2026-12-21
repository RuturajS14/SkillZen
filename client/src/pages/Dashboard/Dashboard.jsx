import { useEffect, useState, useCallback } from "react";

import {
  Bot,
  FileText,
  Code2,
  Flame,
} from "lucide-react";

import DashboardLayout from "../../components/layouts/DashboardLayout";
import DashboardGrid from "../../components/dashboard/DashboardGrid";

import StatCard from "../../components/dashboard/StatCard";
import InterviewChart from "../../components/charts/InterviewChart";
import CodingPieChart from "../../components/dashboard/CodingPieChart";
import GoalCard from "../../components/dashboard/GoalCard";
import RecommendationCard from "../../components/dashboard/RecommendationCard";
import UpcomingInterview from "../../components/dashboard/UpcomingInterview";
import ActivityCard from "../../components/dashboard/ActivityCard";
import AchievementCard from "../../components/dashboard/AchievementCard";

import { getDashboardData } from "../../services/dashboardService";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch the latest dashboard information
  const fetchDashboard = useCallback(async (showLoader = false) => {
    if (showLoader) {
      setLoading(true);
    }

    try {
      const res = await getDashboardData();

      if (res.data.success) {
        setDashboardData(res.data);
      }
    } catch (error) {
      console.error("Dashboard Error:", error);

      if (error.response?.status === 401) {
        alert("Please login again.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Initial dashboard data
    fetchDashboard(true);

    // Refresh when an A2Z problem is marked solved/unsolved
    const handleCodingProgressUpdate = () => {
      fetchDashboard();
    };

    window.addEventListener(
      "codingProgressUpdated",
      handleCodingProgressUpdate
    );

    // Poll the backend every 5 seconds for updates
    const intervalId = setInterval(() => {
      fetchDashboard();
    }, 5000);

    return () => {
      window.removeEventListener(
        "codingProgressUpdated",
        handleCodingProgressUpdate
      );

      clearInterval(intervalId);
    };
  }, [fetchDashboard]);

  // Loading screen
  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[70vh] items-center justify-center">
          <div className="text-center">
            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-zinc-700 border-t-violet-500" />

            <p className="text-lg font-medium text-white">
              Loading Dashboard...
            </p>

            <p className="mt-2 text-sm text-zinc-500">
              Fetching your latest preparation data
            </p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Error screen
  if (!dashboardData) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[70vh] items-center justify-center">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-10 text-center">
            <h2 className="text-2xl font-bold text-white">
              Unable to load dashboard
            </h2>

            <p className="mt-2 text-zinc-400">
              Please refresh the page or login again.
            </p>

            <button
              onClick={() => fetchDashboard(true)}
              className="mt-6 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700"
            >
              Refresh Dashboard
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const stats = dashboardData.stats || {};
  const interviewProgress = dashboardData.interviewProgress || [];
  const codingProgress = dashboardData.codingProgress || {};
  const dailyGoal = dashboardData.dailyGoal || {};

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl">
        {/* PAGE TITLE */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white">
            Dashboard Overview
          </h1>

          <p className="mt-2 text-zinc-400">
            Track your interview preparation and placement progress.
          </p>
        </div>

        <DashboardGrid>
          {/* STATS */}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="AI Interviews"
              value={stats.totalInterviews || 0}
              subtitle="Completed interviews"
              icon={<Bot className="text-white" size={28} />}
              color="bg-violet-600"
            />

            <StatCard
              title="Interview Score"
              value={`${stats.averageInterviewScore || 0}/10`}
              subtitle="Average AI score"
              icon={<Bot className="text-white" size={28} />}
              color="bg-purple-600"
            />

            <StatCard
              title="Resume Score"
              value={`${stats.resumeScore || 0}%`}
              subtitle="ATS Optimized"
              icon={<FileText className="text-white" size={28} />}
              color="bg-green-600"
            />

            <StatCard
              title="Coding Solved"
              value={stats.codingSolved || 0}
              subtitle="Problems completed"
              icon={<Code2 className="text-white" size={28} />}
              color="bg-blue-600"
            />
          </div>

          {/* STREAK */}
          <div className="mt-6">
            <div className="max-w-sm">
              <StatCard
                title="Current Streak"
                value={stats.streak || 0}
                subtitle="Days in a row 🔥"
                icon={<Flame className="text-white" size={28} />}
                color="bg-orange-500"
              />
            </div>
          </div>

          {/* CHARTS */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <InterviewChart data={interviewProgress} />

            <CodingPieChart
              solved={codingProgress.solved || 0}
              total={codingProgress.total || 180}
              easy={codingProgress.easy || 0}
              medium={codingProgress.medium || 0}
              hard={codingProgress.hard || 0}
            />
          </div>

          {/* GOAL + RECOMMENDATION */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <GoalCard
              progress={dashboardData.goalProgress || 0}
              mockInterviewCompleted={
                dailyGoal.mockInterviewCompleted || false
              }
              codingPracticeCompleted={
                dailyGoal.codingPracticeCompleted || false
              }
              resumeReviewCompleted={
                dailyGoal.resumeReviewCompleted || false
              }
            />

            <RecommendationCard
              recommendation={
                dashboardData.recommendation ||
                "Start practicing for your next interview."
              }
            />
          </div>

          {/* UPCOMING + ACTIVITY */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <UpcomingInterview
              interview={dashboardData.upcomingInterview || null}
            />

            <ActivityCard
              activities={dashboardData.activities || []}
            />
          </div>

          {/* ACHIEVEMENTS */}
          <div className="mt-6">
            <AchievementCard
              achievements={dashboardData.achievements || []}
            />
          </div>
        </DashboardGrid>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;