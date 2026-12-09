
import type { Metadata } from "next";
import { AuthProvider } from "../context/AuthContext";
export const metadata: Metadata = {
    title: "HRM System",
    description: "Human Resource Management System",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>
                <AuthProvider>{children}</AuthProvider>
            </body>
        </html>
    );
}
