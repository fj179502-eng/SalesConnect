import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate } from "react-router-dom";
const AddActivityLogs = () => {
    const [userId, setUserId] = useState("");
    const [action, setAction] = useState("");
    const [detail, setDetail] = useState("");
    const [user, setUser] = useState([]);
    const [entityType, setEntityType] = useState("");
    const [entityId, setEntityId] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem("token");
            const body = { user_id: userId, action: action, details: detail, entity_type: entityType, entity_id: entityId };
            const result = await fetch(`http://localhost:5000/api/activity`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(body)
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Faild to fetch Aticity logs");
            }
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

                <h3 className="title1">Add Activity Logs</h3>

                <form onSubmit={onSubmitForm}>
                    <div className="form-group1">
                        <label htmlFor="user">User</label>
                        <select id="userId" name="userId" required value={userId} onChange={(e) => setUserId(e.target.value)}>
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
                        <input type="text" name="action" required placeholder="Enter..." value={action} onChange={(e) => setAction(e.target.value)} />
                    </div>

                    <div className="form-group1" >
                        <label htmlFor="entityType">Entity Type</label>
                        <input type="text" name="entityType" required placeholder="Enter..." value={entityType} onChange={(e) => setEntityType(e.target.value)} />
                    </div>

                    <div className="form-group1" >
                        <label htmlFor="entityId">Entity Id</label>
                        <input type="number" name="entityId" required placeholder="Enter..." value={entityId} onChange={(e) => setEntityId(e.target.value)} />
                    </div>


                    <div className="form-group1" >
                        <label htmlFor="action">Detail</label>
                        <textarea name="details" placeholder="Enter..." value={detail} onChange={(e) => setDetail(e.target.value)}></textarea>
                    </div>

                    <br />
                    <button type="submit" className="btn1" >Add</button>

                </form>

            </div>
        </div>
    )
}
export default AddActivityLogs;