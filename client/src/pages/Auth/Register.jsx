import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layouts/AuthLayout";
import { registerUser } from "../../services/authService";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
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
      const res = await registerUser(formData);

      alert(res.data.message);

      navigate("/login");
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
            Create your SkillZen account
          </p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>

          {/* Name */}
          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Full Name
            </label>

            <div className="flex items-center rounded-xl border border-zinc-700 bg-zinc-900/60 px-4">
              <User size={18} className="text-zinc-500" />

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full bg-transparent px-3 py-4 text-white placeholder:text-zinc-500 outline-none"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Email
            </label>

            <div className="flex items-center rounded-xl border border-zinc-700 bg-zinc-900/60 px-4">
              <Mail size={18} className="text-zinc-500" />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full bg-transparent px-3 py-4 text-white placeholder:text-zinc-500 outline-none"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Password
            </label>

            <div className="flex items-center rounded-xl border border-zinc-700 bg-zinc-900/60 px-4">
              <Lock size={18} className="text-zinc-500" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                className="w-full bg-transparent px-3 py-4 text-white placeholder:text-zinc-500 outline-none"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={18} className="text-zinc-500" />
                ) : (
                  <Eye size={18} className="text-zinc-500" />
                )}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="text-center text-sm text-red-500">
              {error}
            </p>
          )}

          {/* Create Account */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 py-4 font-semibold text-white transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <p className="text-center text-zinc-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-violet-400 hover:text-violet-300"
            >
              Login
            </Link>
          </p>

        </form>
      </div>
    </AuthLayout>
  );
}

export default Register;