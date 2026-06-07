import pool from "../config/db.js";
export const addActivityLog = async (req, res) => {
    try {
        const { user_id, action, entity_type, entity_id, details } = req.body;
        if (!user_id || !action || !entity_type || !entity_id || !details) {
            return res.status(400).json("All fileds are required");
        }
        const result = await pool.query(`INSERT INTO activity_logs(user_id,action,entity_type, entity_id,details)VALUES($1,$2,$3,$4,$5)RETURNING *`, [user_id, action, entity_type, entity_id, details]);
        return res.status(200).json({ message: "activity logs add sucessfully" });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Databse Error");
    }
}

export const getAllActivityLog = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM activity_logs`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(200).json("Database Error");
    }
}

export const getActivityLog = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM activity_logs WHERE activity_id=$1`, [id]);
        if (result.rows.length == 0) {
            return res.status("Data not found")
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(200).json("Database Error");
    }
}

export const updateActivityLog = async (req, res) => {
    try {
        const { id } = req.params;
        const { user_id, action, entity_type, entity_id, details } = req.body;
        if (!user_id || !action || !entity_type || !entity_id || !details) {
            return res.status(400).json("All fileds are required");
        }
        const result = await pool.query(`Update activity_logs SET user_id=$1,action=$2,entity_type=$3,entity_id=$4 ,details=$5 WHERE activity_id=$6 RETURNING *`, [user_id, action, entity_type, entity_id, details, id]);
        if (result.rows.length == 0) {
            return res.status(404).json("Data not found");
        }
        return res.status(200).json({ message: "activity logs update sucessfully" });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Databse Error");
    }
}

export const deleteActivityLog = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM activity_logs WHERE activity_id=$1 RETURNING *`, [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Data not found" });
        }
        return res.status(200).json({ message: "Deleted successfully" });
    }
    catch (err) {
        console.error(err);
        return res.status(200).json("Database Error");
    }
}