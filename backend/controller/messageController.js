import pool from "../config/db.js";
import { createMessage, getMessagesByChat } from "../services/messageService.js";

export const addMessage = async (req, res) => {
    try {
        const { chat_id, sender_id, text, attachments } = req.body;
        if (!chat_id || !sender_id || !text || !attachments) {
            return res.status(400).json("All fileds are required");
        }
        const result = await pool.query(`INSERT INTO messages(chat_id,sender_id,text,attachments)VALUES($1,$2,$3,$4)RETURNING *`, [chat_id, sender_id, text, attachments ? `{${attachments}}` : '{}']);
        return res.status(200).json({ message: "Message Add Successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getAllMessage = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM messages`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getMessage = async (req, res) => {
    try {
        const { id } = req.params
        const result = await pool.query(`SELECT * FROM messages WHERE message_id=$1`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json({ message: "Data not found" });
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
}

export const updateMessage = async (req, res) => {
    try {
        const { id } = req.params;
        const { chat_id, sender_id, text, attachments } = req.body;
        if (!chat_id || !sender_id || !text) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const result = await pool.query(`UPDATE messages SET chat_id=$1,sender_id=$2,text=$3,attachments=$4 WHERE message_id=$5 RETURNING *`, [chat_id, sender_id, text, attachments ? `{${attachments}}` : '{}', id]);
        if (result.rows.length == 0) {
            return res.status(404).json({ message: "Data not found" });
        }
        return res.status(200).json({ message: "Message Update Successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
}

export const deleteMessage = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query(
            "DELETE FROM messages WHERE message_id = $1 RETURNING *",
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ message: "Message not found" });
        }

        res.json({ message: "Message deleted successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Database error" });
    }
};


export const getMessagesByChatId = async (req, res) => {
    try {
        const { chat_id } = req.params;

        const messages = await getMessagesByChat(chat_id);

        return res.json(messages);
    } catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
};