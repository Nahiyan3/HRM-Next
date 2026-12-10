"use client";
import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

interface ProtectedRouteProps {
    allowedRoles?: ("ADMIN" | "EMPLOYEE")[];
    children: ReactNode;
}

const ProtectedRoute = ({ allowedRoles,children}: ProtectedRouteProps) => {
    const { user, isAuthenticated, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (isLoading) {
            return;
        }

        if (!isAuthenticated || !user) {
            router.replace("/login");
        } else if (allowedRoles && !allowedRoles.includes(user.role)) {
            router.replace("/");
        }
    }, [isLoading, isAuthenticated, user, allowedRoles, router]);
    if (isLoading || !isAuthenticated || !user) {
        return null;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return null;
    }

    return <>{children}</>;

};

export default ProtectedRoute;