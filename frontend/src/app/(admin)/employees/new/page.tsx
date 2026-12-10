"use client";
import { useState, useEffect } from "react";
import type { CreateEmployeeInput } from "../../../../types/employee";
import { createEmployee } from "../../../../services/employeeService";
import { useRouter } from "next/navigation";
import type { Section } from "../../../../types/section";
import { getAllSections } from "../../../../services/sectionService";
import EmployeeForm from "../../../../components/EmployeeForm";
import "../../../../pages/AddEmployee.css";

function AddEmployee() {
    const router = useRouter();

    const [sections, setSections] = useState<Section[]>([]);

    useEffect(() => {
        const fetchSections = async () => {
            try {
                const data = await getAllSections();
                setSections(data);
            } catch (error) {
                alert("Failed to load sections.");
            }
        };

        fetchSections();
    }, []);

    const initialValues: CreateEmployeeInput = {
        employee_code: "",
        first_name: "",
        last_name: "",
        email: "",
        date_joined: ""
    };

    const handleSubmit = async (formData: CreateEmployeeInput) => {
        try {
            await createEmployee(formData);

            alert("Employee created successfully!");
            router.push("/employees");
        } catch (error) {
            alert("Failed to create employee.");
        }
    };

    return (
        <div>
            <div className="add-employee-header">
                <h1>Add New Employee</h1>
            </div>

            <EmployeeForm
                initialValues={initialValues}
                sections={sections}
                onSubmit={handleSubmit}
                submitLabel="Create Employee"
            />
        </div>
    );
}

export default AddEmployee;
