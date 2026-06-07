import pool from "../config/db.js";

export const addFile = async (req, res) => {
    try {
        const { uploaded_by, file_url, file_type, size_kb } = req.body;
        if (!uploaded_by || !file_url || !file_type || !size_kb) {
            return res.status(400).json("All fileds are required");
        }
        const result = await pool.query(`INSERT INTO files(uploaded_by, file_url, file_type, size_kb) VALUES($1, $2, $3, $4) RETURNING *`,[uploaded_by, file_url, file_type, size_kb]);
        return res.status(200).json({ message: "File Add Successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Erorr");
    }
}

export const getAllFile = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM files`);
        return res.status(200).json({ data: result.rows });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}



export const getFile = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM files WHERE file_id=$1`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json("Data not found");
        }
        return res.status(200).json({ data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const updateFile = async (req, res) => {
    try {
        const { id } = req.params;
        const { uploaded_by, file_url, file_type, size_kb } = req.body;
        if (!uploaded_by || !file_url || !file_type || !size_kb) {
            return res.status(400).json("All fields are required");
        }
        const result = await pool.query(`UPDATE files SET uploaded_by=$1,file_url=$2, file_type=$3,size_kb=$4 WHERE file_id=$5 RETURNING *`, [uploaded_by, file_url, file_type, size_kb, id]);
        if (result.rows.length === 0) {
            return res.status(404).json("Data not found");
        }
        return res.status(200).json({ message: "File update Successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Erorr");
    }
}


export const deleteFile = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(`DELETE FROM files WHERE file_id=$1 RETURNING *`, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Data not found" });
        }
        return res.status(200).json({ message: "File delete successfully", data: result.rows[0] });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};