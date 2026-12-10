import type { ReactNode } from "react";
import NextProtectedRoute from "../../components/NextProtectedRoute";
import NextAdminLayout from "../../components/layouts/NextAdminLayout";

export default function AdminGroupLayout({ children }: { children: ReactNode }) {
    return (
        <NextProtectedRoute allowedRoles={["ADMIN"]}>
            <NextAdminLayout>{children}</NextAdminLayout>
        </NextProtectedRoute>
    );
}
