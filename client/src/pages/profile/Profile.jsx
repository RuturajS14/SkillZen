import React, { useEffect, useState } from "react";
import API from "../../services/api";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [user, setUser] = useState({
    fullName: "",
    email: "",
    college: "",
    degree: "",
    graduationYear: "",
    bio: "",
  });

  const [stats, setStats] = useState({
    total: 180,
    solved: 0,
    percentage: 0,
  });

  // Load profile and A2Z progress
  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const profileResponse = await API.get("/profile");
        const profileUser = profileResponse.data.user;

        setUser({
          fullName: profileUser.fullName || "",
          email: profileUser.email || "",
          college: profileUser.college || "",
          degree: profileUser.degree || "",
          graduationYear: profileUser.graduationYear || "",
          bio: profileUser.bio || "",
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load your profile. Please log in again."
        );
      } finally {
        setLoading(false);
      }
    };

    const loadProgress = async () => {
      try {
        const response = await API.get("/a2z/progress");
        const progress = response.data.progress || [];

        // Count unique solved problems
        const solvedIds = new Set(
          progress.map((item) => {
            const problem = item.problem;
            return problem?._id || item.problemId || item._id;
          }).filter(Boolean)
        );

        const solved = solvedIds.size;

        setStats({
          total: 180,
          solved,
          percentage: Math.round((solved / 180) * 100),
        });
      } catch (err) {
        console.error("Unable to load A2Z progress:", err);
      }
    };

    loadProfile();
    loadProgress();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setMessage("");
      setError("");

      const response = await API.put("/profile", {
        fullName: user.fullName,
        college: user.college,
        degree: user.degree,
        graduationYear: user.graduationYear,
        bio: user.bio,
      });

      const updatedUser = response.data.user;

      setUser((previous) => ({
        ...previous,
        fullName: updatedUser.fullName || "",
        email: updatedUser.email || previous.email,
        college: updatedUser.college || "",
        degree: updatedUser.degree || "",
        graduationYear: updatedUser.graduationYear || "",
        bio: updatedUser.bio || "",
      }));

      setIsEditing(false);
      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to save your profile."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">
        Loading your profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-violet-400">
            SkillZen Account
          </p>

          <h1 className="text-3xl font-bold md:text-4xl">
            My Profile
          </h1>

          <p className="mt-2 text-zinc-400">
            Manage your personal information and track your learning journey.
          </p>
        </div>

        {/* Messages */}
        {message && (
          <div className="mb-5 rounded-xl border border-emerald-700 bg-emerald-950/40 p-4 text-emerald-300">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-5 rounded-xl border border-red-700 bg-red-950/40 p-4 text-red-300">
            {error}
          </div>
        )}

        {/* Profile Card */}
        <div className="mb-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-violet-500/20 text-4xl font-bold text-violet-400">
              {user.fullName
                ? user.fullName.charAt(0).toUpperCase()
                : "U"}
            </div>

            <div className="flex-1">
              <h2 className="text-2xl font-bold">
                {user.fullName || "Your Name"}
              </h2>

              <p className="mt-1 text-zinc-400">
                {user.email || "your.email@example.com"}
              </p>

              <p className="mt-2 text-sm text-violet-400">
                SkillZen Learner
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsEditing((previous) => !previous);
                setMessage("");
                setError("");
              }}
              className="rounded-xl bg-violet-600 px-5 py-2.5 font-medium transition hover:bg-violet-500"
            >
              {isEditing ? "Cancel Editing" : "Edit Profile"}
            </button>
          </div>
        </div>

        {/* Personal Information */}
        <div className="mb-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="mb-6 text-xl font-bold">
            Personal Information
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { label: "Full Name", name: "fullName" },
              { label: "Email Address", name: "email" },
              { label: "College", name: "college" },
              { label: "Degree", name: "degree" },
              { label: "Graduation Year", name: "graduationYear" },
            ].map((field) => (
              <div key={field.name}>
                <label className="mb-2 block text-sm text-zinc-400">
                  {field.label}
                </label>

                <input
                  type="text"
                  name={field.name}
                  value={user[field.name]}
                  onChange={handleChange}
                  disabled={!isEditing || field.name === "email"}
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-violet-500 disabled:opacity-70"
                />
              </div>
            ))}
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm text-zinc-400">
              About Me
            </label>

            <textarea
              name="bio"
              value={user.bio}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="Tell us about yourself..."
              rows={4}
              className="w-full resize-none rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-violet-500 disabled:opacity-70"
            />
          </div>

          {isEditing && (
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="rounded-xl bg-violet-600 px-6 py-3 font-medium transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                onClick={() => window.location.reload()}
                disabled={saving}
                className="rounded-xl border border-zinc-700 px-6 py-3 font-medium transition hover:bg-zinc-800 disabled:opacity-60"
              >
                Discard Changes
              </button>
            </div>
          )}
        </div>

        {/* Learning Statistics */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="mb-6 text-xl font-bold">
            Learning Statistics
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
              <p className="text-sm text-zinc-400">
                Total DSA Problems
              </p>

              <h3 className="mt-2 text-3xl font-bold text-violet-400">
                {stats.total}
              </h3>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
              <p className="text-sm text-zinc-400">
                Problems Solved
              </p>

              <h3 className="mt-2 text-3xl font-bold text-emerald-400">
                {stats.solved}
              </h3>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
              <p className="text-sm text-zinc-400">
                Overall Progress
              </p>

              <h3 className="mt-2 text-3xl font-bold text-sky-400">
                {stats.percentage}%
              </h3>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full bg-sky-500 transition-all"
                  style={{ width: `${stats.percentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;