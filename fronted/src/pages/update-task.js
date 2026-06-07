import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate, useParams } from 'react-router-dom';
const UpdateTask = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [deal, setDeal] = useState([]);
    const [user, setUser] = useState([]);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({ deal_id: "", assigned_to: "", title: "", due_date: "", status: "", priority: "" });

    useEffect(() => {
        const fetchTask = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/task/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "faild to fetch task data");
                }
                const task = data.data ? data.data : data;
                setFormData({
                    deal_id: data.deal_id || "",
                    assigned_to: data.assigned_to || "",
                    title: data.title || "",
                    due_date: task.due_date ? task.due_date.split("T")[0] : "",
                    status: data.status || "",
                    priority: data.priority || "",
                })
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
    }, [id]);

    const handleEditChange = async (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }
    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");

            const result = await fetch(`http://localhost:5000/api/task/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData),
            });

            const data = await result.json();

            if (!result.ok) {
                throw new Error(data.message || "task update failed");
            }

            alert("task update successfully");
            navigate("/view-task");

        } catch (err) {
            console.error(err);
            setError(err.message);
        }
    };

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
                const result = await fetch(`http://localhost:5000/api/user`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch User");
                }
                if (Array.isArray(data)) {
                    setUser(data);
                }
                else if (Array.isArray(data.data)) {
                    setUser(data.data)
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


    return (
        <div className="container">
            <div className="home1">
                {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>
                        {error}
                    </div>
                )}
                <h3 className="title1">Update Task</h3>
                <form onSubmit={handleUpdate}>
                    <div className="form-group1">
                        <label htmlFor="deal">Deal</label>
                        <select id="deal_id" name="deal_id" required value={formData.deal_id} onChange={handleEditChange}>
                            <option value="">Select</option>
                            {
                                deal.length > 0 ? (
                                    deal.map((de) => (
                                        <option key={de.deal_id} value={de.deal_id}>{de.title}</option>
                                    ))
                                ) :
                                    (
                                        <option disabled>no deal available</option>
                                    )
                            }
                        </select>
                    </div>

                    <div className="form-group1">
                        <label htmlFor='assignedTo'>Assigned To</label>
                        <select id="assigned_to" name="assigned_to" required value={formData.assigned_to} onChange={handleEditChange}>
                            <option value="">Select</option>
                            {user.length > 0 ? (
                                user.map((u) => (
                                    <option key={u.assigned_to} value={u.user_id}>{u.name}</option>
                                ))
                            ) : (
                                <option disabled>No Onwer available</option>
                            )}
                        </select>
                    </div>

                    <div className="form-group1">
                        <label htmlFor="title">Title</label>
                        <input type="text" name="title" required placeholder="Enter..." value={formData.title} onChange={handleEditChange} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="dueDate">Due Date</label>
                        <input type="date" name="due_date" value={formData.due_date} onChange={handleEditChange} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="status">Status</label>
                        <input type="text" name="status" required placeholder="Enter..." value={formData.status} onChange={handleEditChange} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="priority">Priority</label>
                        <input type="text" name="priority" required placeholder="Enter..." value={formData.priority} onChange={handleEditChange} />
                    </div>

                    <br />
                    <button type="submit" className='btn3' >Update</button>



                </form>
            </div>
        </div>
    )
}
export default UpdateTask;