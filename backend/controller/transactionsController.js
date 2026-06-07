import pool from "../config/db.js";
export const addTransaction = async (req, res) => {
    try {
        const { deal_id, amount, type, status, reference_no } = req.body;
        if (!deal_id || !amount || !type || !status || !reference_no) {
            return res.status(400).json("All Fields are required");
        }
        const result = await pool.query(`INSERT INTO transactions(deal_id,amount,type,status,reference_no)VALUES($1,$2,$3,$4,$5)RETURNING *`, [deal_id, amount, type, status, reference_no]);
        return res.status(200).json({ message: "Transaction Add Successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("All fields are required");
    }
}

export const getAllTransaction = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM transactions`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
}

export const getTransaction = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM transactions WHERE transaction_id=$1`, [id]);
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


export const updateTransaction = async (req, res) => {
    try {
        const { id } = req.params;
        const { deal_id, amount, type, status, reference_no } = req.body;
        if (!deal_id || !amount || !type || !status || !reference_no) {
            return res.status(400).json("All Fields are required");
        }
        const result = await pool.query(`UPDATE transactions SET deal_id=$1,amount=$2,type=$3,status=$4,reference_no=$5 WHERE transaction_id=$6 RETURNING *`, [deal_id, amount, type, status, reference_no, id]);

        if (result.rows.length == 0) {
            return res.status(401).json("Data not found");
        }
        return res.status(200).json({ message: "Transaction update Successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("All fields are required");
    }
}

export const deleteTransaction = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM transactions WHERE transaction_id=$1 RETURNING *`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json({ message: "Transaction not found" });
        }
        return res.status(200).json({ message: "Transaction deleted successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
}