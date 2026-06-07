import React, { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom";
import "./style/style.css";
const UpdateNotification = () => {
    const { id } = useParams();
    const [user, setUser] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const navigate = useNavigate();

    const [formData, setFormData] = useState({ user_id: "", message: "", status: "", type: "", is_read: false });

    useEffect(() => {
        const fetchNotification = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/notification/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "faild to fetch notification");
                }
                setFormData({
                    user_id: data.data.user_id || "",
                    message: data.data.message || "",
                    status: data.data.status || "",
                    type: data.data.type || "",
                    is_read: data.data.is_read ?? false
                });
            }
            catch (err) {
                console.error(err);
                setError(err.message);
            }
        }
        fetchNotification();
    }, [id]);

    const handleEditChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            console.log("Sending Data:", formData);

            const result = await fetch(`http://localhost:5000/api/notification/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData)
            });
            const data = await result.json();

            console.log("Response:", data);
            if (!result.ok) {
                throw new Error(data.message || "Notification update failed");
            }

            alert("Notification Updated Successfully");
            navigate("/view-notification");

        } catch (err) {
            console.error("Update Error:", err);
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

                <h3 className="title1">Update Notification</h3>

                <form onSubmit={handleUpdate}>

                    <div className="form-group1">
                        <label htmlFor="user">User</label>
                        <select name="user_id" value={formData.user_id} onChange={handleEditChange}>
                            <option value="">Select User</option>
                            {user.map(u => (
                                <option key={u.user_id} value={u.user_id}>{u.name} </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group1">
                        <label htmlFor="message">Message</label>
                        <input name="message" value={formData.message} onChange={handleEditChange} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="status">Status</label>
                        <input name="status" value={formData.status} onChange={handleEditChange} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="type">Type</label>
                        <input name="type" value={formData.type} onChange={handleEditChange} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="isRead">Is Read</label>
                        <select name="is_read" value={formData.is_read.toString()} onChange={(e) => setFormData(prev => ({ ...prev, is_read: e.target.value === "true" }))}>
                            <option value="">Select</option>
                            <option value="false">False</option>
                            <option value="true">True</option>
                        </select>
                    </div>

                    <br />
                    <button type="submit" className="btn1">Update</button>
                </form>
            </div>
        </div>
    );
};

export default UpdateNotification;