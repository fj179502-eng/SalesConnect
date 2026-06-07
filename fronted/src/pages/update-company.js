import React, { useState, useEffect, use } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./style/style.css";

const UpdateCompany = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);

    const [formData, setFormData] = useState({ compnay_name: "", industry: "", owner_id: "" });

    useEffect(() => {
        const fetchCompany = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/company/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch the company data");
                }
                setFormData({
                    company_name: data.company_name || "",
                    industry: data.industry || "",
                    owner_id: data.owner_id || "",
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
        fetchCompany();

    }, [id]);

    const handleEditChanage = async (e) => {
        const { name, value } = e.target;
        setFormData(pre => ({ ...pre, [name]: value }));
    }
    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/company/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData)
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Faild to update the company ");

            }
            alert("Update Company successfully");
            navigate("/view-company")
        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }
    }

    useEffect(() => {
        const fetchUsers = async () => {
            setLoading(true);
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/user`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Failed to fetch users");
                }
                if (Array.isArray(data)) {
                    setUsers(data);
                }
                else if (Array.isArray(data.data)) {
                    setUsers(data.data);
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
        };
        fetchUsers();
    }, []);





    return (
        <div className="container">
            <div className="home1">
                {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>
                        {error}
                    </div>
                )}
                <h3 className="title1">Update Companies</h3>

                <form onSubmit={handleUpdate}>
                    <div className="form-group1">
                        <label htmlFor="companyName">Company Name</label>
                        <input type="text" id="company_name" required name="company_name" value={formData.company_name} onChange={handleEditChanage} />

                    </div>

                    <div className="form-group1">
                        <label htmlFor="industry">Industry Name</label>
                        <input id="industry" type="text" name="industry" required placeholder="Enter..." value={formData.industry} onChange={handleEditChanage} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="ownerId">Owner Name</label>
                        <select id="owner_id" name="owner_id" value={formData.owner_id} onChange={handleEditChanage}>
                            <option value="">Select Owner</option>
                            {loading ? (
                                <option disabled>Loading owners...</option>
                            ) : users.length > 0 ? (
                                users.map((u) => (
                                    <option key={u.user_id} value={u.user_id}>{u.name}</option>
                                ))
                            ) : (
                                <option disabled>No owners available</option>
                            )}
                        </select>
                    </div>

                    <button type="submit" className='btn3' >Update</button>
                </form>
            </div>
        </div>
    );
}
export default UpdateCompany;