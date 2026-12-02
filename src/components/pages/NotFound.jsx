import React from "react";
import { useNavigate } from "react-router-dom";
import { AlertCircle, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100 flex flex-col justify-center items-center px-4 text-center">
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 mb-5">
        <AlertCircle className="h-10 w-10 text-blue-400" />
      </div>
      <h1 className="text-4xl font-bold text-white">404</h1>
      <p className="text-slate-400 mt-2 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <button
        type="button"
        onClick={() => navigate("/dashboard", { replace: true })}
        className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </button>
    </div>
  );
};

export default NotFound;
