function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090B]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 py-12 md:flex-row">

        {/* Logo & Description */}
        <div>
          <h2 className="text-3xl font-black">
            <span className="text-white">Skill</span>
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-300 bg-clip-text text-transparent">
              Zen
            </span>
          </h2>

          <p className="mt-3 max-w-sm text-zinc-400">
            AI-powered placement preparation platform helping students crack
            technical interviews and land their dream jobs.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap gap-8 text-zinc-400">
          <a href="#features" className="transition hover:text-white">
            Features
          </a>

          <a href="#pricing" className="transition hover:text-white">
            Pricing
          </a>

          <a href="#faq" className="transition hover:text-white">
            FAQ
          </a>

          <a href="#" className="transition hover:text-white">
            Contact
          </a>
        </div>

      </div>

      <div className="border-t border-white/10 py-6 text-center text-sm text-zinc-500">
        © 2026 SkillZen. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;