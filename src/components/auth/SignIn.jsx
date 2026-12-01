import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import { Eye, EyeOff } from "lucide-react";

function SignIn() {
  const { login, loading, setLoading } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");
      setLoading(true);

      await login(username, password);

      navigate("/dashboard", { replace: true });
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto flex justify-center items-center min-h-screen">
      <form
        onSubmit={handleSubmit}
        className="bg-slate-800 shadow-lg rounded-xl p-4 flex flex-col gap-5 min-w-125!"
      >
        <h2 className="text-center text-xl font-semibold text-white">
          Sign In
        </h2>

        {/* Username */}
        <input
          type="text"
          placeholder="Username example emilys"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          className="border border-slate-200/20 outline-0 focus:ring-1 focus:ring-blue-500 rounded-md p-2 text-white"
        />

        {/* Password */}
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password example emilyspass"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border border-slate-200/20 outline-0 focus:ring-1 focus:ring-blue-500 rounded-md p-2 w-full text-white"
          />

          <button
            type="button"
            className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <Eye className="text-slate-400 size-5" />
            ) : (
              <EyeOff className="text-slate-400 size-5" />
            )}
          </button>
        </div>

        {/* Error */}
        {error && <p className="text-red-400 text-sm">{error}</p>}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 transition-colors duration-200 text-white py-2 rounded-md"
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}

export default SignIn;
