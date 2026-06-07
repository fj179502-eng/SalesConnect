import pool from "../config/db.js";

export const getDashboard = async (req, res) => {
    try {
        const users = await pool.query("SELECT COUNT(*) FROM users");
        const companies = await pool.query("SELECT COUNT(*) FROM companies");
        const deals = await pool.query("SELECT COUNT(*) FROM deals");
        const revenue = await pool.query("SELECT COALESCE(SUM(value), 0) FROM deals");

        const status = await pool.query(
            `SELECT status, COUNT(*) FROM deals GROUP BY status`
        );

        const activities = await pool.query(
            `SELECT al.*, u.name 
             FROM activity_logs al 
             LEFT JOIN users u ON u.user_id = al.user_id 
             ORDER BY al.timestamp DESC 
             LIMIT 5`
        );

        res.json({
            users: users.rows[0].count,
            companies: companies.rows[0].count,
            deals: deals.rows[0].count,
            revenue: revenue.rows[0].coalesce,
            status: status.rows,
            activities: activities.rows
        });

    } catch (err) {
        console.error("Dashboard Error:", err.message);
        res.status(500).json({ message: "Server error: " + err.message });
    }
};