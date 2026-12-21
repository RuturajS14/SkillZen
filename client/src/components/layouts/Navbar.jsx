import { Button } from "../ui";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#09090B]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-24 max-w-[1700px] items-center justify-between px-12">

        {/* Logo */}
        <a href="/" className="text-5xl font-black tracking-[-0.05em]">
          <span className="text-white">Skill</span>
          <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-300 bg-clip-text text-transparent">
            Zen
          </span>
        </a>

        {/* Navigation */}
        <nav className="hidden items-center gap-12 md:flex">
          <a
            href="#features"
            className="text-lg font-medium text-zinc-300 transition duration-300 hover:text-white"
          >
            Features
          </a>

          <a
            href="#how"
            className="text-lg font-medium text-zinc-300 transition duration-300 hover:text-white"
          >
            How It Works
          </a>

          <a
            href="#pricing"
            className="text-lg font-medium text-zinc-300 transition duration-300 hover:text-white"
          >
            Pricing
          </a>

          <a
            href="#faq"
            className="text-lg font-medium text-zinc-300 transition duration-300 hover:text-white"
          >
            FAQ
          </a>
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-6">
          <Link
            to="/login"
            className="text-[17px] text-zinc-400 transition hover:text-white"
          >
            Login
          </Link>

          <Button>
            Get Started
          </Button>
        </div>

      </div>
    </header>
  );
}

export default Navbar;