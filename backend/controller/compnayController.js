import pool from "../config/db.js"

export const addCompany = async (req, res) => {
    try {
        const { company_name, industry, owner_id } = req.body;
        if (!company_name || !industry || !owner_id) {
            return res.status(400).json("All Fileds are required");
        }
        const result = await pool.query(`INSERT INTO companies(company_name,industry,owner_id)VALUES($1,$2,$3)RETURNING *`, [company_name, industry, owner_id]);
        if (result.rows.length == 0) {
            return res.status(404).json({ message: "Company Data not found" })
        }
        return res.status(200).json({ message: "Company Add Successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getAllCompany = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM companies`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getCompany = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM companies WHERE company_id=$1`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json({ message: "Company Data not found" })
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}


export const updateCompany = async (req, res) => {
    try {
        const { id } = req.params;
        const { company_name, industry, owner_id } = req.body;
        if (!company_name || !industry || !owner_id) {
            return res.status(400).json("All Fileds are required");
        }
        const result = await pool.query(`UPDATE companies SET company_name=$1, industry=$2, owner_id=$3 WHERE company_id=$4 RETURNING *`, [company_name, industry, owner_id, id]);
        if (result.rows.length == 0) {
            return res.status(404).json({ message: "Company Data not found" })
        }
        return res.status(200).json({ message: "Company Update Successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const deleteCompany = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM companies WHERE company_id=$1 RETURNING *`, [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Company Data not found" });
        }

        return res.status(200).json({
            message: "Company deleted successfully",
            data: result.rows[0]
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
};