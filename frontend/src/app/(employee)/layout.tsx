import type { ReactNode } from "react";
import NextProtectedRoute from "../../components/NextProtectedRoute";
import NextEmployeeLayout from "../../components/layouts/NextEmployeeLayout";

export default function EmployeeGroupLayout({ children }: { children: ReactNode }) {
    return (
        <NextProtectedRoute allowedRoles={["EMPLOYEE"]}>
            <NextEmployeeLayout>{children}</NextEmployeeLayout>
        </NextProtectedRoute>
    );
}
