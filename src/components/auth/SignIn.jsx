import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import { useToast } from "../context/ToastProvider";
import { Eye, EyeOff, Lock, User, Sparkles, ArrowRight } from "lucide-react";

function SignIn() {
  const { user, login, loading, setLoading } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      navigate("/dashboard", { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError("");
      setLoading(true);
      await login(username.trim(), password);
      toast.success("Signed in successfully");
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCredentials = () => {
    setUsername("emilys");
    setPassword("emilyspass");
    setError("");
  };

  return (
    <div className="min-h-dvh bg-[#09090f] flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      <div className="pointer-events-none fixed inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.2),_transparent_70%)]" />

      <div className="relative z-10 w-full max-w-md">
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-8">
          {/* <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 mb-3"> */}
            <img src="/images/nousu-logo.png" className="h-12 w-12 rounded-xl mb-3" />
          {/* </div> */}
          <h1 className="text-2xl font-bold text-white">Welcome back</h1>
          <p className="text-sm text-zinc-400 mt-1">
            Sign in to access your Nousu workspace
          </p>
        </div>

        {/* Card */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl p-6 sm:p-8 flex flex-col gap-5"
        >
          {/* Username */}
          <div>
            <label
              htmlFor="username"
              className="block text-xs font-medium text-zinc-400 mb-1.5"
            >
              Username
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
              <input
                id="username"
                type="text"
                placeholder="e.g. emilys"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full bg-[#09090f]/80 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 transition-colors"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-xs font-medium text-zinc-400 mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-[#09090f]/80 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none rounded-xl pl-10 pr-10 py-2.5 text-sm text-white placeholder:text-zinc-600 transition-colors"
              />
              <button
                type="button"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <Eye className="size-4" />
                ) : (
                  <EyeOff className="size-4" />
                )}
              </button>
            </div>
          </div>

          {/* Demo credentials helper */}
          <div className="flex items-center justify-between bg-[#09090f]/70 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-zinc-400">
            <span>
              Demo: <strong className="text-zinc-200">emilys</strong> /{" "}
              <strong className="text-zinc-200">emilyspass</strong>
            </span>
            <button
              type="button"
              onClick={fillDemoCredentials}
              className="text-indigo-400 hover:text-indigo-300 font-medium"
            >
              Auto-fill
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm rounded-xl px-3.5 py-2">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 transition-all text-white font-medium py-2.5 rounded-xl text-sm shadow-lg shadow-indigo-500/25"
          >
            {loading ? "Signing In..." : "Sign In"}
            {!loading && <ArrowRight className="h-4 w-4" />}
          </button>

          <p className="text-center text-sm text-zinc-400">
            Don&apos;t have an account?{" "}
            <Link
              to="/signup"
              className="text-indigo-400 hover:text-indigo-300 font-medium"
            >
              Create one
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignIn;
