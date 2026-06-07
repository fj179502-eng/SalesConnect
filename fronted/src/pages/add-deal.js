import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import "./style/style.css";

const AddDeal = () => {
    const [title, setTitle] = useState("");
    const [companyId, setCompanyId] = useState("");
    const [company, setCompany] = useState([]);
    const [assignedTo, setAssignedTo] = useState("");
    const [users, setUsers] = useState([]);
    const [status, setStatus] = useState("");
    const [stages, setStages] = useState("");
    const [value, setValue] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const navigate = useNavigate();
    const onSubmitForm = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const body = { title: title, company_id: companyId, assigned_to: assignedTo, status: status, stage: stages, value: value };
            const result = await fetch(`http://localhost:5000/api/deal`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(body)
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Faild to fetch deal");
            }
            navigate("/view-deal");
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

    useEffect(() => {
        const fetchCompany = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/company`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch company");
                }
                if (Array.isArray(data)) {
                    setCompany(data);
                }
                else if (Array.isArray(data.data)) {
                    setCompany(data.data)
                }
                else {
                    setCompany([]);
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
        fetchCompany();
    }, []);


    return (
        <div className="container">
            <div className="home1">
                {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>
                        {error}
                    </div>
                )}
                <h3 className='title1'>Add Deal</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group1">
                        <label htmlFor='title'>Title</label>
                        <input type="text" name="title" required placeholder="Enter..." value={title} onChange={(e) => setTitle(e.target.value)} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor='companyName'>Company Name</label>
                        <select id="compnayId" name="companyId" required value={companyId} onChange={(e) => setCompanyId(e.target.value)}>
                            <option value="">Select company</option>
                            {company.length > 0 ? (
                                company.map((comp) => (
                                    <option key={comp.company_id} value={comp.company_id}>{comp.company_name}</option>
                                ))
                            ) : (
                                <option disabled>No Company available</option>
                            )}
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
                        <label htmlFor="Status" >Status</label>
                        <select id='status' name='status' required value={status} onChange={(e) => setStatus(e.target.value)}>
                            <option value="">Select</option>
                            <option value="new">New</option>
                            <option value="in-progress">In Progress</option>
                            <option value="won">Won</option>
                            <option value="lost">Lost</option>
                        </select>
                    </div>

                    <div className='form-group1'>
                        <label htmlFor='stage'>Stages</label>
                        <input type="text" name='stages' required placeholder='Enter...' value={stages} onChange={(e) => setStages(e.target.value)} />
                    </div>

                    <div className='form-group1'>
                        <label htmlFor='value'>Value</label>
                        <input type="number" name='value' required placeholder='Enter...' value={value} onChange={(e) => setValue(e.target.value)} />
                    </div>
                    <br />

                    <button type="submit" className='btn1' >Add</button>



                </form>
            </div>
        </div>
    );
};

export default AddDeal;