import clsx from "clsx";
function Button({ children }) {
  return (
    <button className="rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 px-8 py-4 text-lg font-semibold text-white shadow-[0_0_35px_rgba(168,85,247,.45)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_50px_rgba(168,85,247,.7)]">
      {children}
    </button>
  );
}

export default Button;