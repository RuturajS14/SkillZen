import { useEffect, useState } from "react";
import {
  FileText,
  Upload,
  Loader2,
  CheckCircle,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";

import DashboardLayout from "../../components/layouts/DashboardLayout";

import {
  getResume,
  analyzeResume,
} from "../../services/resumeService";

function Resume() {
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);

  const [selectedFile, setSelectedFile] = useState(null);

  const [analysis, setAnalysis] = useState({
    atsScore: 0,
    strengths: [],
    weaknesses: [],
    suggestions: [],
  });

  // ==========================================
  // LOAD EXISTING RESUME ANALYSIS
  // ==========================================

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const data = await getResume();

        console.log("Resume Data:", data);

        if (data.resume) {
          setAnalysis({
            atsScore: data.resume.atsScore || 0,
            strengths: data.resume.strengths || [],
            weaknesses: data.resume.weaknesses || [],
            suggestions: data.resume.suggestions || [],
          });
        }
      } catch (error) {
        console.error("Resume Load Error:", error);

        if (error.response?.status !== 404) {
          console.error(
            error.response?.data?.message ||
              "Failed to load resume."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, []);

  // ==========================================
  // FILE SELECT
  // ==========================================

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    // Maximum 5 MB
    if (file.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/jpg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert(
        "Please upload a PDF, JPG, JPEG or PNG file."
      );

      e.target.value = "";
      return;
    }

    setSelectedFile(file);
  };

  // ==========================================
  // ANALYZE RESUME
  // ==========================================

  const handleAnalyze = async () => {
    if (!selectedFile) {
      alert("Please select your resume first.");
      return;
    }

    try {
      setAnalyzing(true);

      const data =
        await analyzeResume(selectedFile);

      console.log(
        "ATS Analysis:",
        data
      );

      if (data.success) {
        setAnalysis({
          atsScore:
            data.analysis?.atsScore || 0,

          strengths:
            data.analysis?.strengths || [],

          weaknesses:
            data.analysis?.weaknesses || [],

          suggestions:
            data.analysis?.suggestions || [],
        });

        alert(
          "Resume analyzed successfully! 🎉"
        );
      }
    } catch (error) {
      console.error(
        "Resume Analysis Error:",
        error
      );

      if (error.response?.status === 429) {
        alert(
          "AI quota limit reached. Please try again later."
        );
      } else if (
        error.response?.status === 503
      ) {
        alert(
          "AI service is currently busy. Please try again in a few seconds."
        );
      } else {
        alert(
          error.response?.data?.message ||
            "Resume analysis failed."
        );
      }
    } finally {
      setAnalyzing(false);
    }
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[70vh] items-center justify-center">
          <div className="text-center">
            <Loader2
              size={40}
              className="mx-auto animate-spin text-violet-500"
            />

            <p className="mt-4 text-lg font-medium text-white">
              Loading Resume Analyzer...
            </p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // ==========================================
  // SCORE COLOR
  // ==========================================

  const getScoreColor = () => {
    if (analysis.atsScore >= 80) {
      return "text-green-400";
    }

    if (analysis.atsScore >= 60) {
      return "text-yellow-400";
    }

    return "text-red-400";
  };

  // ==========================================
  // MAIN PAGE
  // ==========================================

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl">

        {/* ========================================== */}
        {/* HEADER */}
        {/* ========================================== */}

        <div className="mb-8 flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600">
            <FileText
              size={28}
              className="text-white"
            />
          </div>

          <div>
            <h1 className="text-4xl font-bold text-white">
              Resume Analyzer
            </h1>

            <p className="mt-2 text-zinc-400">
              Upload your resume and get an AI-powered ATS score.
            </p>
          </div>

        </div>

        {/* ========================================== */}
        {/* UPLOAD CARD */}
        {/* ========================================== */}

        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

          <div className="text-center">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-violet-600/20">
              <Upload
                size={36}
                className="text-violet-400"
              />
            </div>

            <h2 className="mt-5 text-2xl font-bold text-white">
              Upload Your Resume
            </h2>

            <p className="mt-2 text-zinc-400">
              Upload PDF, JPG, JPEG or PNG
            </p>

            <p className="mt-1 text-sm text-zinc-500">
              Maximum file size: 5 MB
            </p>

          </div>

          {/* FILE INPUT */}

          <label className="mx-auto mt-8 block max-w-xl cursor-pointer rounded-2xl border-2 border-dashed border-zinc-700 bg-zinc-800/50 p-8 text-center transition hover:border-violet-500 hover:bg-zinc-800">

            <Upload
              size={30}
              className="mx-auto text-zinc-500"
            />

            <p className="mt-3 font-medium text-white">
              {selectedFile
                ? selectedFile.name
                : "Click to choose your resume"}
            </p>

            <p className="mt-2 text-sm text-zinc-500">
              PDF / JPG / JPEG / PNG
            </p>

            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="hidden"
            />

          </label>

          {/* ANALYZE BUTTON */}

          <div className="mt-6 flex justify-center">

            <button
              onClick={handleAnalyze}
              disabled={
                analyzing || !selectedFile
              }
              className="flex items-center gap-2 rounded-xl bg-violet-600 px-8 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
            >

              {analyzing ? (
                <>
                  <Loader2
                    size={20}
                    className="animate-spin"
                  />

                  Analyzing Resume...
                </>
              ) : (
                <>
                  <FileText size={20} />

                  Analyze Resume
                </>
              )}

            </button>

          </div>

        </div>

        {/* ========================================== */}
        {/* ATS SCORE */}
        {/* ========================================== */}

        <div className="mt-6 rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

          <div className="text-center">

            <p className="text-sm font-medium uppercase tracking-wider text-zinc-500">
              ATS Compatibility Score
            </p>

            <div
              className={`mt-4 text-7xl font-bold ${getScoreColor()}`}
            >
              {analysis.atsScore}
              <span className="text-3xl text-zinc-500">
                /100
              </span>
            </div>

            <p className="mt-3 text-zinc-400">
              {analysis.atsScore >= 80
                ? "Excellent ATS compatibility"
                : analysis.atsScore >= 60
                ? "Good, but there is room for improvement"
                : "Your resume needs improvement"}
            </p>

          </div>

          {/* SCORE BAR */}

          <div className="mt-8">

            <div className="h-4 overflow-hidden rounded-full bg-zinc-800">

              <div
                className="h-full rounded-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 transition-all duration-700"
                style={{
                  width: `${analysis.atsScore}%`,
                }}
              />

            </div>

          </div>

        </div>

        {/* ========================================== */}
        {/* ANALYSIS */}
        {/* ========================================== */}

        <div className="mt-6 grid gap-6 md:grid-cols-3">

          {/* STRENGTHS */}

          <div className="rounded-3xl border border-green-500/20 bg-zinc-900 p-6">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10">
                <CheckCircle
                  size={22}
                  className="text-green-400"
                />
              </div>

              <h2 className="text-xl font-bold text-green-400">
                Strengths
              </h2>

            </div>

            <div className="mt-5 space-y-3">

              {analysis.strengths.length > 0 ? (
                analysis.strengths.map(
                  (item, index) => (
                    <div
                      key={index}
                      className="rounded-xl bg-zinc-800 p-3 text-sm text-zinc-300"
                    >
                      ✓ {item}
                    </div>
                  )
                )
              ) : (
                <p className="text-sm text-zinc-500">
                  No strengths available yet.
                </p>
              )}

            </div>

          </div>

          {/* WEAKNESSES */}

          <div className="rounded-3xl border border-yellow-500/20 bg-zinc-900 p-6">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-500/10">
                <AlertTriangle
                  size={22}
                  className="text-yellow-400"
                />
              </div>

              <h2 className="text-xl font-bold text-yellow-400">
                Weaknesses
              </h2>

            </div>

            <div className="mt-5 space-y-3">

              {analysis.weaknesses.length > 0 ? (
                analysis.weaknesses.map(
                  (item, index) => (
                    <div
                      key={index}
                      className="rounded-xl bg-zinc-800 p-3 text-sm text-zinc-300"
                    >
                      ⚠ {item}
                    </div>
                  )
                )
              ) : (
                <p className="text-sm text-zinc-500">
                  No weaknesses available yet.
                </p>
              )}

            </div>

          </div>

          {/* SUGGESTIONS */}

          <div className="rounded-3xl border border-violet-500/20 bg-zinc-900 p-6">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                <Lightbulb
                  size={22}
                  className="text-violet-400"
                />
              </div>

              <h2 className="text-xl font-bold text-violet-400">
                Suggestions
              </h2>

            </div>

            <div className="mt-5 space-y-3">

              {analysis.suggestions.length > 0 ? (
                analysis.suggestions.map(
                  (item, index) => (
                    <div
                      key={index}
                      className="rounded-xl bg-zinc-800 p-3 text-sm text-zinc-300"
                    >
                      💡 {item}
                    </div>
                  )
                )
              ) : (
                <p className="text-sm text-zinc-500">
                  No suggestions available yet.
                </p>
              )}

            </div>

          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}

export default Resume;