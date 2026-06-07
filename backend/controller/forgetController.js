// import crypto from "crypto";
// import pool from "../config/db.js";

// export const forgetPassword = async (req, res) => {
//     try {
//         const { email } = req.body;

//         if (!email) {
//             return res.status(400).json({ message: "Email is required" });
//         }

//         const result = await pool.query(`SELECT * FROM users WHERE email=$1`, [email]);

//         if (result.rows.length === 0) {
//             return res.status(404).json({ message: "Email not found" });
//         }

//         const resetToken = crypto.randomBytes(32).toString("hex");
//         const expiry = new Date(Date.now() + 3600000); // 1 hour

//         await pool.query(`UPDATE users  SET reset_token=$1, reset_token_expiry=$2  WHERE email=$3`, [resetToken, expiry, email]);

//         const resetLink = `http://localhost:3000/reset-password/${resetToken}`;

//         console.log("RESET LINK:", resetLink);
//         return res.status(200).json({ message: "Reset link generated successfully", resetLink });

//     } catch (err) {
//         console.error(err);
//         return res.status(500).json({ message: "Database error" });
//     }
// };

import crypto from "crypto";
import pool from "../config/db.js";
import { sendEmail } from "../utils/sendEmail.js"; // ✅ IMPORT

export const forgetPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const result = await pool.query(`SELECT * FROM users WHERE email=$1`, [email]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Email not found" });
        }

        const resetToken = crypto.randomBytes(32).toString("hex");
        const expiry = new Date(Date.now() + 3600000);

        await pool.query(`UPDATE users SET reset_token=$1, reset_token_expiry=$2 WHERE email=$3`, [resetToken, expiry, email]
        );

        const resetLink = `http://localhost:3000/reset-password/${resetToken}`;

        await sendEmail(email, "Reset Your Password", ` <h3>Password Reset</h3> <p>Click below link to reset your password:</p><a href="${resetLink}">${resetLink}</a>`);

        res.status(200).json({ message: "Reset link sent to email" });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error sending email" });
    }
};