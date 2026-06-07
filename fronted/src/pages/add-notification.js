import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate } from "react-router-dom";

const AddNotification = () => {
    const [userId, setUserId] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState("");
    const [type, setType] = useState("");
    const [isRead, setIsRead] = useState(false);
    const [user, setUser] = useState([]);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const onSubmitForm = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const body = { user_id: userId, message, status, type, is_read: isRead };

            const result = await fetch(`http://localhost:5000/api/notification`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(body)
            });

            const data = await result.json();

            if (!result.ok) {
                throw new Error(data.message || "Failed to add notification");
            }

            navigate("/view-notification");

        } catch (err) {
            console.error(err);
            setError(err.message);
        }
    };

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");

                const result = await fetch(`http://localhost:5000/api/user`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                const data = await result.json();

                if (!result.ok) {
                    throw new Error(data.message);
                }

                setUser(Array.isArray(data) ? data : data.data || []);

            } catch (err) {
                setError(err.message);
            }
        };

        fetchUser();
    }, []);

    return (
        <div className="container">
            <div className="home1">
                {error && <div style={{ color: "red" }}>{error}</div>}

                <h3 className="title1">Add Notification</h3>

                <form onSubmit={onSubmitForm}>

                    <div className="form-group1">
                        <label htmlFor="user">User</label>
                        <select value={userId} onChange={(e) => setUserId(e.target.value)} required>
                            <option value="">Select User</option>
                            {user.map(u => (
                                <option key={u.user_id} value={u.user_id}>{u.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group1">
                        <label htmlFor="message">Message</label>
                        <input type="text" placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)} required />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="status">Status</label>
                        <input type="text" placeholder="Status" value={status} onChange={(e) => setStatus(e.target.value)} required />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="type">Type</label>
                        <input type="text" placeholder="Type" value={type} onChange={(e) => setType(e.target.value)} required />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="isRead">Is Read</label>
                        <select
                            value={isRead.toString()}
                            onChange={(e) => setIsRead(e.target.value === "true")}
                        >
                            <option value="">Select</option>
                            <option value="false">False</option>
                            <option value="true">True</option>
                        </select>
                    </div>

                    <br />
                    <button type="submit" className="btn1">Add</button>
                </form>
            </div>
        </div>
    );
};

export default AddNotification;