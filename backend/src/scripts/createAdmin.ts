import bcrypt from "bcrypt";
import pool from "../config/db.js";

const createAdmin = async () => {
    try {
        const email = "admin@hrm.com";
        const password = "Admin123";

        const passwordHash = await bcrypt.hash(password, 10);

        await pool.query(
            `INSERT INTO users (email, password_hash, role)
             VALUES ($1, $2, $3)`,
            [email, passwordHash, "ADMIN"]
        );

        console.log("Admin account created successfully!");
    } catch (error) {
        console.error("Error creating admin:", error);
    } finally {
        await pool.end();
    }
};

createAdmin();