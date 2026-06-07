import React, { useState, useEffect } from "react";
import "./style/style.css";
import { Link } from "react-router-dom";
const ViewActivityLogs = () => {
    const [activity, setActivity] = useState([]);
    const [user, setUser] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchActivity = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/activity`, {
                    method: "GET",
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch the activity log data");
                }
                if (Array.isArray(data)) {
                    setActivity(data);
                }
                else if (Array.isArray(data.data)) {
                    setActivity(data.data);
                }
                else {
                    setActivity([]);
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
        fetchActivity();
    }, []);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/user`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch user data");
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
    }, [])

    const deleteActivity = async (id) => {
        try {
            if (!window.confirm("Are you sure you went to delete the activity log")) return;
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/activity/${id}`, {
                    method: "DELETE",
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "activity log delete faild");
                }
                setActivity(prev => prev.filter(act => String(act.activity_id) !== String(id)));
            }
            catch (err) {
                console.error(err);
                setError(err.message);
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

    return (
        <div className="container">
            <div className="home2">
                {error && <div className="alert alert-danger">{error}</div>}
                <h3 className="title1">View Activity Log</h3>


                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>User</th>
                            <th>Action</th>
                            <th>Entity Type</th>
                            <th>Entity ID</th>
                            <th>Detail</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {activity.length == 0 ? (
                            <tr>
                                <td colSpan="7" align="center">Data not found</td>
                            </tr>
                        ) : (
                            activity.map((act, index) => {
                                return (
                                    <tr key={act.activity_id}>
                                        <td>{index + 1}</td>
                                        <td>
                                            {
                                                user.find(u => String(u.user_id) === String(act.user_id))?.name || "N/A"
                                            }
                                        </td>
                                        <td>{act.action}</td>
                                        <td>{act.details}</td>
                                        <td>{act.entity_type}</td>
                                        <td>{act.entity_id}</td>
                                        <td>
                                            <Link to={`/update-activitylogs/${act.activity_id}`} className="btn btn-success">Edit</Link> &nbsp;
                                            <button onClick={() => deleteActivity(act.activity_id)} className="btn btn-danger">Delete</button>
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
}
export default ViewActivityLogs;