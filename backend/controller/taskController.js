import pool from "../config/db.js";

export const addTask = async (req, res) => {
    try {
        const { deal_id, assigned_to, title, due_date, status, priority } = req.body;
        if (!deal_id || !assigned_to || !title || !due_date || !status || !priority) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const result = await pool.query(`INSERT INTO tasks(deal_id,assigned_to,title,due_date,status,priority)VALUES($1,$2,$3,$4,$5,$6) RETURNING *`, [deal_id, assigned_to, title, due_date, status, priority]);
        return res.status(201).json({ message: "Task added successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};

export const getAllTask = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM tasks`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getTask = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM tasks WHERE task_id=$1`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json("data is not found");
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}



export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { deal_id, assigned_to, title, due_date, status, priority } = req.body;
        if (!deal_id || !assigned_to || !title || !due_date || !status || !priority) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const result = await pool.query(`UPDATE tasks SET deal_id=$1, assigned_to=$2, title=$3, due_date=$4, status=$5,priority=$6 WHERE task_id=$7 RETURNING *`, [deal_id, assigned_to, title, due_date, status, priority, id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Task not found" });
        }

        return res.status(200).json({ message: "Task updated successfully", data: result.rows[0] });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};



export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM tasks WHERE task_id=$1`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json("data is not found");
        }
        return res.status(200).json({ message: "task delete succesfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
}