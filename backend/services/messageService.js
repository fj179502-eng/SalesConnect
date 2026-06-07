import pool from "../config/db.js";

export const createMessage = async ({ chat_id, sender_id, text, attachments }) => {
    const result = await pool.query(
        `INSERT INTO messages (chat_id, sender_id, text, attachments)
         VALUES ($1, $2, $3, $4) RETURNING *`,
        [chat_id, sender_id, text, attachments || []]
    );

    return result.rows[0];
};

export const getMessagesByChat = async (chat_id) => {
    const result = await pool.query(
        `SELECT * FROM messages WHERE chat_id=$1 ORDER BY created_at ASC`,
        [chat_id]
    );

    return result.rows;
};