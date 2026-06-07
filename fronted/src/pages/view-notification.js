import React, { useState, useEffect } from "react";
import "./style/style.css";
import { Link } from "react-router-dom";
const ViewNotification = () => {
    const [notification, setNotification] = useState([]);
    const [user, setUser] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchNotification = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/notification`, {
                    method: "GET",
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "faild to fetch notification data");
                }
                if (Array.isArray(data)) {
                    setNotification(data);
                }
                else if (Array.isArray(data.data)) {
                    setNotification(data.data);
                }
                else {
                    setNotification([]);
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
        fetchNotification();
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
    }, []);

    const deleteNotification = async (id) => {
        if (!window.confirm("Are you sure you went to delete the notification?")) return;
        try {
            const token = localStorage.getItem("token");
            await fetch(`http://localhost:5000/api/notification/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });
            setNotification(prev => prev.filter(n => n.notification_id !== id));

        } catch (err) {
            console.error(err);
        }
    };


    return (
        <div className="container">
            <div className="home2">
                {error && <div className="alert alert-danger">{error}</div>}
                <h3 className="title1">View Notification</h3>

                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>User</th>
                            <th>Message</th>
                            <th>Status</th>
                            <th>Type</th>
                            <th>Is Read</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {notification.length == 0 ? (
                            <tr>
                                <td colSpan="7" align="center">Data not found</td>
                            </tr>
                        ) : (
                            notification.map((n, index) => {
                                return (
                                    <tr key={n.notification_id} >
                                        <td>{index + 1}</td>
                                        <td>
                                            {
                                                user.find(u => String(u.user_id) === String(n.user_id))?.name || "N/A"
                                            }
                                        </td>
                                        <td>{n.message}</td>
                                        <td>{n.status}</td>
                                        <td>{n.type}</td>
                                        <td>{n.is_read ? "True" : "False"}</td>
                                        <td>
                                            <Link to={`/update-notification/${n.notification_id}`} className="btn btn-success">Edit</Link> &nbsp;
                                            <button onClick={() => deleteNotification(n.notification_id)} className="btn btn-danger">Delete</button>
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
export default ViewNotification;