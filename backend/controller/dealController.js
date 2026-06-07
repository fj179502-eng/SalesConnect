import pool from "../config/db.js";
export const addDeal = async (req, res) => {
    try {
        const { title, company_id, assigned_to, status, stage, value } = req.body;
        if (!title || !company_id || !assigned_to || !status || !stage || !value) {
            return res.status(400).json("All fields are required ");
        }
        const result = await pool.query(`INSERT INTO deals(title,company_id,assigned_to,status,stage,value)VALUES($1,$2,$3,$4,$5,$6)RETURNING *`, [title, company_id, assigned_to, status, stage, value]);
        return res.status(200).json({ message: "Your deal Add Successully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getAllDeal = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM deals`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getDeal = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM deals WHERE deal_id=$1`, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json("Data not found");
        }

        return res.status(200).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
};


export const updateDeal = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, company_id, assigned_to, status, stage, value } = req.body;
        if (!title || !company_id || !assigned_to || !status || !stage || !value) {
            return res.status(400).json("All fields are required ");
        }
        const result = await pool.query(`UPDATE deals set title=$1,company_id=$2,assigned_to=$3,status=$4,stage=$5,value=$6 WHERE deal_id=$7 RETURNING *`, [title, company_id, assigned_to, status, stage, value, id]);
        if (result.rows.length == 0) {
            return res.status(401).json("Data not found");
        }
        return res.status(200).json({ message: "Your deal update Successully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const deleteDeal = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM deals WHERE deal_id=$1 RETURNING *`, [id]);
        if (result.rows.length == 0) {
            return res.status(401).json("Data not found");
        }
        return res.status(200).json({ message: "your deal delete successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}