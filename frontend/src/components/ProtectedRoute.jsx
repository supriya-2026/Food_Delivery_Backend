import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const ProtectedRoute = ({ allowedRole, redirectTo, children }) => {
    const { token, role } = useAuth();

    if (!token || role !== allowedRole) {
        return <Navigate to={redirectTo} replace />;
    }

    return children;
};
