import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useState } from "react";
import AuthLayout from "../../components/layouts/AuthLayout";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);
  setError("");

  try {
    const res = await loginUser(formData);

    if (res.data.success) {
      // Save user in Auth Context
      login(res.data.user);

      alert(res.data.message);

      // Redirect to Dashboard
      navigate("/dashboard");
    }
  } catch (err) {
    setError(
      err.response?.data?.message || "Something went wrong"
    );
  } finally {
    setLoading(false);
  }
};
  return (
    <AuthLayout>
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-2xl">

        {/* Logo */}
        <div className="text-center">
          <h1 className="text-4xl font-black">
            <span className="text-white">Skill</span>
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-300 bg-clip-text text-transparent">
              Zen
            </span>
          </h1>

          <p className="mt-4 text-zinc-400">
            Welcome back! Sign in to continue.
          </p>
        </div>

        {/* Form */}
        <form className="mt-10 space-y-6" onSubmit={handleSubmit}>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Email
            </label>

            <div className="flex items-center rounded-xl border border-zinc-700 bg-zinc-900/60 px-4 transition focus-within:border-violet-500">
              <Mail size={18} className="text-zinc-500" />

              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-transparent px-3 py-4 text-white placeholder:text-zinc-500 outline-none"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Password
            </label>

            <div className="flex items-center rounded-xl border border-zinc-700 bg-zinc-900/60 px-4 transition focus-within:border-violet-500">
              <Lock size={18} className="text-zinc-500" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-transparent px-3 py-4 text-white placeholder:text-zinc-500 outline-none"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-zinc-500 transition hover:text-white"
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <button
              type="button"
              className="text-sm text-violet-400 transition hover:text-violet-300"
            >
              Forgot Password?
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-center text-sm text-red-500">
              {error}
            </p>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 py-4 text-lg font-semibold text-white shadow-[0_0_25px_rgba(168,85,247,0.35)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(168,85,247,0.55)] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

          {/* Register */}
          <p className="text-center text-zinc-400">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-violet-400 hover:text-violet-300"
            >
              Create Account
            </Link>
          </p>

        </form>
      </div>
    </AuthLayout>
  );
}

export default Login;