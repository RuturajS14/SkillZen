function App() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div
        className="rounded-2xl border p-10"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border)",
        }}
      >
        <h1
          className="text-5xl font-bold"
          style={{ color: "var(--color-primary)" }}
        >
          SkillZen
        </h1>

        <p
          className="mt-4"
          style={{ color: "var(--text-secondary)" }}
        >
          AI Powered Placement Preparation Platform
        </p>
      </div>
    </div>
  );
}

export default App;