import React, { useState, useEffect } from "react";
import "./style/style.css";
import { Link } from "react-router-dom";
const ViewTask = () => {
    const [tasks, setTasks] = useState([]);
    const [deal, setDeal] = useState([]);
    const [user, setUser] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTask = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/task`, {
                    method: "GET",
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "faild to fetch task data");
                }
                if (Array.isArray(data)) {
                    setTasks(data);
                }
                else if (Array.isArray(data.data)) {
                    setTasks(data.data);
                }
                else {
                    setTasks([]);
                }
            }
            catch (err) {
                console.error(err);
                setError(err.message);
            }
            finally {
                setLoading(false);
            }
        }
        fetchTask();
    }, []);

    useEffect(() => {
        const fetchDeal = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/deal`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "faild to fetch deal data");
                }
                if (Array.isArray(data)) {
                    setDeal(data);
                }
                else if (Array.isArray(data.data)) {
                    setDeal(data.data);
                }
                else {
                    setDeal([]);
                }
            }
            catch (err) {
                console.error(err);
                setError(err.message);
            }
            finally {
                setLoading(false);
            }
        }
        fetchDeal();
    }, []);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/User`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "faild to fetch User data");
                }
                if (Array.isArray(data)) {
                    setUser(data);
                }
                else if (Array.isArray(data.data)) {
                    setUser(data.data);
                }
                else {
                    setUser([]);
                }
            }
            catch (err) {
                console.error(err);
                setError(err.message);
            }
            finally {
                setLoading(false);
            }
        }
        fetchUser();
    }, []);

    const deleteTask = async (id) => {
        if (!window.confirm("Are you sure you went to delete the task")) return;
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/task`, {
                mehtid: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "task delete faild");
            }
            setTasks(prev => prev.filter(t => String(t.task_id) !== String(id)))
        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }
    }




    return (
        <div className="container">
            <div className="home2">
                {error && <div className="alert alert-danger">{error}</div>}
                <h3 className="title1">View Task</h3>
                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>Deal</th>
                            <th>Assign To</th>
                            <th>Title</th>
                            <th>Due Date</th>
                            <th>Status</th>
                            <th>Priority</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.length == 0 ? (
                            <tr>
                                <td colSpan="7" align="center">Data Not Found</td>
                            </tr>
                        ) : (
                            tasks.map((t, index) => {
                                return (
                                    <tr key={t.task_id}>
                                        <td>{index + 1}</td>
                                        <td>
                                            {
                                                deal.find(d => String(d.deal_id) == String(d.deal_id))?.title || "N/A"
                                            }
                                        </td>

                                        <td>
                                            {
                                                user.find(u => String(u.user_id) === String(t.assigned_to))?.name || "N/A"
                                            }
                                        </td>
                                        <td>{t.title}</td>
                                        <td>{t.due_date}</td>
                                        <td>{t.status}</td>
                                        <td>{t.priority}</td>

                                        <td>
                                            <Link to={`/update-task/${t.task_id}`} className="btn btn-success" >Edit</Link>&nbsp;
                                            <button onClick={() => deleteTask(t.task_id)} className="btn btn-danger">Delete</button>
                                        </td>

                                    </tr>
                                )
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
};
export default ViewTask;