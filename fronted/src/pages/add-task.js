import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate } from 'react-router-dom';
const AddTask = () => {
    const [dealId, setDealId] = useState("");
    const [deal, setDeal] = useState([]);
    const [assignedTo, setAssignedTo] = useState("");
    const [users, setUsers] = useState([]);
    const [title, setTitle] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const onSubmitForm = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const body = { deal_id: dealId, assigned_to: assignedTo, title: title, due_date: dueDate, status: status, priority: priority };
            const result = await fetch(`http://localhost:5000/api/task`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(body)
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "faild to fetch task");
            }
            navigate("/view-task");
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
                    setUsers(data);
                }
                else if (Array.isArray(data.data)) {
                    setUsers(data.data)
                }
                else {
                    setUsers([]);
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
                <h3 className="title1">Add Task</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group1">
                        <label htmlFor="deal">Deal</label>
                        <select id="dealId" name="dealId" required value={dealId} onChange={(e) => setDealId(e.target.value)}>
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
                        <select id="assignedTo" name="assignedTo" required value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)}>
                            <option value="">Select</option>
                            {users.length > 0 ? (
                                users.map((u) => (
                                    <option key={u.assigned_to} value={u.user_id}>{u.name}</option>
                                ))
                            ) : (
                                <option disabled>No Onwer available</option>
                            )}
                        </select>
                    </div>

                    <div className="form-group1">
                        <label htmlFor="title">Title</label>
                        <input type="text" name="title" required placeholder="Enter..." value={title} onChange={(e) => setTitle(e.target.value)} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="dueDate">Due Date</label>
                        <input type="date" name="dueDate" required placeholder="Enter..." value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="status">Status</label>
                        <input type="text" name="status" required placeholder="Enter..." value={status} onChange={(e) => setStatus(e.target.value)} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="priority">Priority</label>
                        <input type="text" name="priority" required placeholder="Enter..." value={priority} onChange={(e) => setPriority(e.target.value)} />
                    </div>



                    <br />
                    <button type="submit" className="btn1">Add</button>



                </form>
            </div>
        </div>
    )
}
export default AddTask;