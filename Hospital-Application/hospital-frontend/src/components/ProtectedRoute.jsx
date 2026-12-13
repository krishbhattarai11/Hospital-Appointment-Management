import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../data/auth";

export default function ProtectedRoute({ children, allowedRoles }) {
    const user = getCurrentUser();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (!allowedRoles.includes(user.role)) {
        return <Navigate to="/" replace />;
    }

    return children;
}