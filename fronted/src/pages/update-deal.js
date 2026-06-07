import React, { useState, useEffect, use } from "react";
import "./style/style.css";
import { useNavigate, useParams } from "react-router-dom";

const UpdateDeal = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [users, setUsers] = useState([]);
    const [company, setCompany] = useState([]);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({ title: "", company_id: "", assigned_to: "", status: "", stage: "", value: "" });

    useEffect(() => {
        const fetchDeal = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/deal/${id}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                const data = await result.json();

                if (!result.ok) {
                    throw new Error(data.message || "failed to fetch deal");
                }

                setFormData({
                    title: data.title || "",
                    company_id: data.company_id || "",
                    assigned_to: data.assigned_to || "",
                    status: data.status || "",
                    stage: data.stage || "",
                    value: data.value || "",
                });

            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDeal();
    }, [id]);

    const handleEditChanage = async (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/deal/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData)
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Deal update faild ");
            }
            alert("Deal Update Successfully");
            navigate("/view-deal");
        }
        catch (err) {
            console.error(err);
            setError(err.message);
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
                <h3 className='title1'>Update Deal</h3>
                <form onSubmit={handleUpdate}>
                    <div className="form-group1">
                        <label htmlFor='title'>Title</label>
                        <input type="text" name="title" required placeholder="Enter..." value={formData.title} onChange={handleEditChanage} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor='CompnyName'>Company Name</label>
                        <select id="compnay_id" name="company_id" required value={formData.company_id} onChange={handleEditChanage}>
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
                        <label htmlFor='Assigned'>Assigned To</label>
                        <select id="assigned_to" name="assigned_to" required value={formData.assigned_to} onChange={handleEditChanage}>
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
                        <select id='status' name='status' required value={formData.status} onChange={handleEditChanage}>
                            <option value="">Select</option>
                            <option value="new">New</option>
                            <option value="in-progress">In Progress</option>
                            <option value="won">Won</option>
                            <option value="lost">Lost</option>
                        </select>
                    </div>

                    <div className='form-group1'>
                        <label htmlFor='stage'>Stages</label>
                        <input type="text" name='stages' required placeholder='Enter...' value={formData.stage} onChange={handleEditChanage} />
                    </div>

                    <div className='form-group1'>
                        <label htmlFor='value'>Value</label>
                        <input type="number" name='value' required placeholder='Enter...' value={formData.value} onChange={handleEditChanage} />
                    </div>
                    <br />

                    <button type="submit" className='btn3' >Update</button>



                </form>
            </div>
        </div>
    );
}
export default UpdateDeal