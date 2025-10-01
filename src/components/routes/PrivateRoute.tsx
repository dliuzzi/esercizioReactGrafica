import { type User } from "../contexts/UserContext";
import { Navigate } from "react-router-dom";

interface PrivateRouteProps {
  user: User | null;
  children: React.ReactNode;
};

export default function PrivateRoute({ user, children }: PrivateRouteProps) {
    if (!user || !user.loggedIn) {
        return <Navigate to="/login" />
    }

    return children
}