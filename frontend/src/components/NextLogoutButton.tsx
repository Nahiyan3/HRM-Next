"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

const NextLogoutButton = () => {
    const { logout } = useAuth();
    const router = useRouter();

    const handleLogout = async () => {
        await logout();
        router.replace("/login");
    };

    return (
        <button onClick={handleLogout}>
            Logout
        </button>
    );
};

export default NextLogoutButton;