function AuthLayout({ children }) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#09090B]">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute left-1/2 top-[-250px] h-[900px] w-[900px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[180px]" />

        <div className="absolute -left-40 top-60 h-[450px] w-[450px] rounded-full bg-fuchsia-500/10 blur-[170px]" />

        <div className="absolute -right-40 top-60 h-[450px] w-[450px] rounded-full bg-cyan-400/10 blur-[170px]" />

      </div>

      <div className="flex min-h-screen items-center justify-center px-6">
        {children}
      </div>
    </section>
  );
}

export default AuthLayout;