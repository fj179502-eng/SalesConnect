import pool from "../config/db.js";

// ADD
export const addNotification = async (req, res) => {
    try {
        const { user_id, message, status, type, is_read } = req.body;

        if (!user_id || !message || !status || !type || typeof is_read !== "boolean") {
            return res.status(400).json({ message: "All fields are required" });
        }

        const result = await pool.query(
            `INSERT INTO notifications(user_id,message,status,type,is_read)
             VALUES($1,$2,$3,$4,$5) RETURNING *`,
            [user_id, message, status, type, is_read]
        );

        return res.status(200).json({
            message: "Notification added successfully",
            data: result.rows[0]
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};

// GET ALL
export const getAllNotification = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM notifications`);
        return res.status(200).json({ data: result.rows });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};

// GET SINGLE
export const getNotification = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `SELECT * FROM notifications WHERE notification_id=$1`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Data not found" });
        }

        return res.status(200).json({ data: result.rows[0] });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};

// UPDATE
export const updateNotification = async (req, res) => {
    try {
        const { id } = req.params;
        const { user_id, message, status, type, is_read } = req.body;

        if (!user_id || !message || !status || !type || typeof is_read !== "boolean") {
            return res.status(400).json({ message: "All fields are required" });
        }

        const result = await pool.query(
            `UPDATE notifications 
             SET user_id=$1, message=$2, status=$3, type=$4, is_read=$5 
             WHERE notification_id=$6 
             RETURNING *`,
            [user_id, message, status, type, is_read, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Data not found" });
        }

        return res.status(200).json({
            message: "Notification updated successfully",
            data: result.rows[0]
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};

// DELETE
export const deleteNotification = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `DELETE FROM notifications WHERE notification_id=$1 RETURNING *`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Data not found" });
        }

        return res.status(200).json({
            message: "Notification deleted successfully"
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};