import { Navigate } from "react-router-dom";
import { ROLES } from "@/utils/constants";

function AdminRoute({ user, children }) {
    if (!user || user.role !== ROLES.ADMIN) {
        return <Navigate to="/" replace />
    }
    return children;
}

export default AdminRoute;
