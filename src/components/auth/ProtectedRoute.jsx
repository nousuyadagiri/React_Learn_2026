import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div>
        <div className="flex justify-center gap-1 items-center min-h-dvh">
          <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-blue-500 me-1"></div>
          <h2>Checking authentication...</h2>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  return children;
};
