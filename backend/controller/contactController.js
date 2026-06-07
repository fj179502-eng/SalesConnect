import pool from "../config/db.js";

export const addContact = async (req, res) => {
    try {
        const { name, phone, email, company_id } = req.body;
        if (!name || !phone || !email || !company_id) {
            return res.status(400).json("All fields are required");
        }
        const result = await pool.query(`INSERT INTO contacts(name,phone,email,company_id)VALUES($1,$2,$3,$4)RETURNING *`, [name, phone, email, company_id]);
        return res.status(200).json({ message: "Your contact add sucessfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getAllContact = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM contacts`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getContact = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM contacts WHERE contact_id=$1`, [id]);
        if (result.rows.length === 0) {
            return res.status(404).json("Data not found");
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const updateContact = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, phone, email, company_id } = req.body;
        if (!name || !phone || !email || !company_id) {
            return res.status(400).json("All fields are required");
        }
        const result = await pool.query(`update contacts SET name=$1,phone=$2,email=$3,company_id=$4 WHERE contact_id=$5 RETURNING *`, [name, phone, email, company_id, id]);
        if (result.rows.length == 0) {
            return res.status(401).json("Data not found");
        }
        return res.status(200).json({ message: "Your contact update sucessfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const deleteContact = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `DELETE FROM contacts WHERE contact_id=$1`,
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ message: "Data not found" });
        }

        return res.status(200).json({ message: "Contact deleted successfully" });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};