import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./style/style.css";

const AddCompany = () => {
    const [companyName, setCompanyName] = useState("");
    const [industry, setIndustry] = useState("");
    const [ownerId, setOwnerId] = useState("");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const navigate = useNavigate();

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem("token");
            const body = { company_name: companyName, industry: industry, owner_id: ownerId };
            const result = await fetch(`http://localhost:5000/api/company`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(body)
            });
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Failed to add company");
            }
            navigate("/view-company");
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
                <h3 className="title1">Add Companies</h3>

                <form onSubmit={onSubmitForm}>
                    <div className="form-group1">
                        <label htmlFor="companyName">Company Name</label>
                        <input id="companyName" type="text" name="companyName" required placeholder="Enter..." value={companyName} onChange={(e) => setCompanyName(e.target.value)}
                        />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="industry">Industry Name</label>
                        <input id="industry" type="text" name="industry" required placeholder="Enter..." value={industry} onChange={(e) => setIndustry(e.target.value)} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="ownerId">Owner Name</label>
                        <select id="ownerId" name="ownerId" required value={ownerId} onChange={(e) => setOwnerId(e.target.value)}>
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

                    <button type="submit" className="btn1" disabled={loading}>
                        {loading ? "Adding..." : "Add"}
                    </button>
                </form>
            </div>
        </div>
    );
}
export default AddCompany;