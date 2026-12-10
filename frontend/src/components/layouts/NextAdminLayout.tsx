import type { ReactNode } from "react";
import NextSidebarLayout from "./NextSidebarlayout";

const NextAdminLayout = ({ children }: { children: ReactNode }) => {
    const links = [
        { path: "/dashboard", label: "Dashboard" },
        { path: "/employees", label: "Employee Management" },
        { path: "/sections", label: "Section Management" },
        { path: "/users", label: "User Management" },
    ];

    return (
        <NextSidebarLayout title="ADMIN MENU" links={links}>
            {children}
        </NextSidebarLayout>
    );
};

export default NextAdminLayout;
