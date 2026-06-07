import bcrypt from "bcryptjs";
import pool from "../config/db.js";

export const resetPassword = async (req, res) => {
    try {
        const { token, password } = req.body;
        const result = await pool.query(`SELECT * FROM users  WHERE reset_token=$1 AND reset_token_expiry > NOW()`, [token]);

        if (result.rows.length === 0) {
            return res.status(400).json({ message: "Invalid or expired token" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        await pool.query(`UPDATE users SET password=$1, reset_token=NULL, reset_token_expiry=NULL WHERE reset_token=$2`, [hashedPassword, token]);

        res.json({ message: "Password reset successful" });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Database Error" });
    }
};