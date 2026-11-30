import type React from "react";
import { useAuth } from "./AuthContext";
import { SpinnerLoading } from "../components/SpinnerLoading";
import { Navigate } from "react-router-dom";

interface PrivateRouteProps {
  children: React.ReactNode;
}
export const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const { isAuthenticated, initialized } = useAuth();

  if (!initialized) {
   return <SpinnerLoading />;
  }
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  } else return <>{children}</>;
};
