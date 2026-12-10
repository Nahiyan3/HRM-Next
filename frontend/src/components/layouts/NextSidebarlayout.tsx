"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NextLogoutButton from "../NextLogoutButton";

interface SidebarLink {
    path: string;
    label: string;
}

interface NextSidebarLayoutProps {
    title: string;
    links: SidebarLink[];
    children: ReactNode;
}

const NextSidebarLayout = ({ title, links, children }: NextSidebarLayoutProps) => {
    const pathname = usePathname();

    const navLinkStyle = (isActive: boolean) => ({
        display: "block",
        padding: "12px 15px",
        marginBottom: "8px",
        borderRadius: "6px",
        textDecoration: "none",
        color: isActive ? "#ffffff" : "#d1d5db",
        backgroundColor: isActive ? "#2563eb" : "transparent",
    });

    return (
        <div style={{ display: "flex", minHeight: "100vh" }}>
            <aside style={{
                width: "240px",
                backgroundColor: "#1f2937",
                padding: "25px 15px",
                color: "white",
                flexShrink: 0,
            }}>
                <h2 style={{ marginBottom: "30px" }}>HRM System</h2>
                <p style={{ color: "#9ca3af", marginBottom: "15px" }}>{title}</p>

                <nav>
                    {links.map((link) => (
                        <Link
                            key={link.path}
                            href={link.path}
                            style={navLinkStyle(pathname === link.path)}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div style={{ marginTop: "40px" }}>
                    <NextLogoutButton />
                </div>
            </aside>

            <main style={{
                flex: 1,
                padding: "30px",
                backgroundColor: "#f3f4f6",
                minWidth: 0,
            }}>
                {children}
            </main>
        </div>
    );
};

export default NextSidebarLayout;