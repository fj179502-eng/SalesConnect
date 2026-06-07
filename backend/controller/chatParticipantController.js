import pool from "../config/db.js";

export const addChatParticipant = async (req, res) => {
    try {
        const { chat_id, user_id } = req.body;
        if (!chat_id || !user_id) {
            return res.status(400).json("All fields are required");
        }
        const result = await pool.query(`INSERT INTO chat_participants(chat_id,user_id)VALUES($1,$2)RETURNING *`, [chat_id, user_id]);
        return res.status(200).json({ message: "Chat Participant add successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Databae Error");
    }
}

export const getAllChatparticipant = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM chat_participants`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getChatparticipant = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM chat_participants WHERE participant_id=$1`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json("Data not found");
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const updateChatParticipant = async (req, res) => {
    try {
        const { id } = req.params;
        const { chat_id, user_id } = req.body;
        if (!chat_id || !user_id) {
            return res.status(400).json("All fields are required");
        }
        const result = await pool.query(`UPDATE chat_participants SET chat_id=$1,user_id=$2 WHERE participant_id=$3 RETURNING *`, [chat_id, user_id, id]);
        if (result.rows.length = 0) {
            return res.status(404).json("Data not found");
        }
        return res.status(200).json({ message: "Chat Participant update successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Databae Error");
    }
}


export const deleteChatparticipant = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM chat_participants WHERE participant_id=$1`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json("Data not found");
        }
        return res.status(200).json({ message: "chat participant delete successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}