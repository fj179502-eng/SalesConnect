import react, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate, useParams } from "react-router-dom";
const UpdateActivityLogs = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [user, setUser] = useState([]);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({ user_id: "", action: "", entity_type: "", entity_id: "", details: "" });

    useEffect(() => {
        const fetchActivity = async () => {
            try {
                const token = localStorage.getItem("token");

                const result = await fetch(`http://localhost:5000/api/activity/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                const data = await result.json();

                if (!result.ok) {
                    throw new Error(data.message || "failed to fetch activity data");
                }

                setFormData({
                    user_id: data.user_id || "",
                    action: data.action || "",
                    details: data.details || "",
                    entity_type: data.entity_type || "",
                    entity_id: data.entity_id || ""
                });

            } catch (err) {
                console.error(err);
                setError(err.message);
            }
        };

        fetchActivity();
    }, [id]);

    const handleEditChange = async (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }
    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/activity/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData),
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message | "activity log update faild");
            }
            alert("activity log update successfully");
            navigate("/view-activitylogs");
        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    }


    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/user`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch user");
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


    return (
        <div className="container">
            <div className="home1">
                {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>
                        {error}
                    </div>
                )}

                <h3 className="title1">Update Activity Logs</h3>

                <form onSubmit={handleUpdate}>
                    <div className="form-group1">
                        <label htmlFor="user">User</label>
                        <select id="user_id" name="user_id" required value={formData.user_id} onChange={handleEditChange}>
                            <option value="">Select</option>
                            {user.length > 0 ? (
                                user.map((u) => (
                                    <option key={u.user_id} value={u.user_id}>{u.name}</option>
                                ))
                            ) : (
                                <option disabled>No User available</option>
                            )
                            }
                        </select>
                    </div>

                    <div className="form-group1" >
                        <label htmlFor="action">Action</label>
                        <input type="text" name="action" required placeholder="Enter..." value={formData.action} onChange={handleEditChange} />
                    </div>

                    <div className="form-group1" >
                        <label htmlFor="action">Entity Type</label>
                        <input type="text" name="entity_type" required placeholder="Enter..." value={formData.entity_type} onChange={handleEditChange} />
                    </div>

                    <div className="form-group1" >
                        <label htmlFor="action">Entity Id</label>
                        <input type="number" name="entity_id" required placeholder="Enter..." value={formData.entity_id} onChange={handleEditChange} />
                    </div>

                    <div className="form-group1" >
                        <label htmlFor="action">Detail</label>
                        <textarea name="details" placeholder="Enter..." value={formData.details} onChange={handleEditChange}></textarea>
                    </div>

                    <br />
                    <button type="submit" className="btn3" >Update</button>

                </form>

            </div>
        </div>
    )
}
export default UpdateActivityLogs;