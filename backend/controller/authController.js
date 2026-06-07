import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import { generateToken, generateRefreshToken } from "../utils/generateToken.js";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        if (!name || !email || !password || !role) {
            return res.status(400).json("All fields are required");
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(`INSERT INTO users(name,email,password,role)VALUES($1,$2,$3,$4)RETURNING *`, [name, email, hashedPassword, role]);
        return res.status(200).json({ message: "Your registration successful", token: generateToken(result.rows[0]) });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getUsers = async (req, res) => {
    try {
        const result = await pool.query(`SELECT user_id,name,email,role FROM users`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const result = await pool.query(
            "SELECT * FROM users WHERE email=$1",
            [email]
        );

        if (result.rows.length === 0) {
            return res.status(400).json("User not found");
        }

        const user = result.rows[0];

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(400).json("Invalid credentials");
        }

        // 🔥 JWT TOKEN
        const token = jwt.sign(
            { user_id: user.user_id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({
            message: "Login success",
            token,
            user: {
                user_id: user.user_id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (err) {
        console.log(err);
        res.status(500).json("Server error");
    }
};
export const refreshToken = async (req, res) => {
    try {
        const { refreshToken } = req.body;
        if (!refreshToken) {
            return res.status(401).json("Refresh Token is required");
        }
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
        const result = await pool.query(`SELECT * FROM refresh_tokens WHERE user_id=$1 AND token=$2`, [decoded.user_id, refreshToken]);
        if (result.rows.length == 0) {
            return res.status(400).json("Inviald Refresh Token")
        }
        const accessToken = generateToken(decoded);
        return res.status(200).json({ accessToken });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const logout = async (req, res) => {
    try {
        const { token } = req.body;
        const result = await pool.query(`DELETE FROM refresh_tokens WHERE token=$1`, [token]);
        return res.status(200).json({ message: "Logged out successfully" });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}
