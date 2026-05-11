import { Navigate, useLocation } from "react-router-dom";
import { LoadingSpinner } from "./LoadingSpinner";
import { useAuth } from "../context/AuthContext";

export function ProtectedRoute({ children }: { children: React.ReactElement }) {
  const { token, loading } = useAuth();
  const loc = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (!token) {
    return <Navigate to="/" replace state={{ from: loc.pathname }} />;
  }

  return children;
}
