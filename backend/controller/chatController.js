import pool from "../config/db.js";

export const addChat = async (req, res) => {
    try {
        const { name, type, last_message_id } = req.body;
        if (!name || !type || !last_message_id) {
            return res.status(400).json("All Fields are required");
        }
        const result = await pool.query(`INSERT INTO chats (name,type,last_message_id)VALUES($1,$2,$3)RETURNING *`, [name, type, last_message_id]);
        return res.status(200).json({ message: "Chat Add Successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getAllChat = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM chats`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getChat = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM chats WHERE chat_id=$1`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json("Chat Data is not found")
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const updateChat = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, type, last_message_id } = req.body;
        if (!name || !type || !last_message_id) {
            return res.status(400).json("All Fields are required");
        }
        const result = await pool.query(`UPDATE chats SET name=$1,type=$2,last_message_id=$3 WHERE chat_id=$4 RETURNING *`, [name, type, last_message_id, id]);
        if (result.rows.length == 0) {
            return res.status(404).json("Chat Data is not found");
        }
        return res.status(200).json({ message: "Chat Update Successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const deleteChat = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM chats WHERE chat_id=$1 RETURNING *`, [id]);

        if (result.rowCount === 0) {
            return res.status(404).json({ message: "Chat Data is not found" });
        }

        return res.status(200).json({ message: "Chat Delete Successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}