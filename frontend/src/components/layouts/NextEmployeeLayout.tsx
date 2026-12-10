import type { ReactNode } from "react";
import NextSidebarLayout from "./NextSidebarlayout";

const NextEmployeeLayout = ({ children }: { children: ReactNode }) => {
    const links = [
        { path: "/employee-dashboard", label: "Dashboard" },
        { path: "/my-profile", label: "My Profile" },
        { path: "/edit-my-profile", label: "Edit My Profile" },
        { path: "/change-password", label: "Change Password" },
    ];

    return (
        <NextSidebarLayout title="EMPLOYEE MENU" links={links}>
            {children}
        </NextSidebarLayout>
    );
};

export default NextEmployeeLayout;
