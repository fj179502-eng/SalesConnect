import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./style/style.css";
const ViewCompany = () => {
    const [company, setCompany] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchCompany = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch("http://localhost:5000/api/company", {
                    method: "GET",
                    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` }
                })
                const data = await response.json();
                if (!response.ok) {
                    throw new Error(data.message || "Failed to fetch company");
                }
                if (Array.isArray(data)) {
                    setCompany(data);
                }
                else if (Array.isArray(data.data)) {
                    setCompany(data.data);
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


    const deleteCompany = async (id) => {
        if (!window.confirm("Are you sure you want to delete this Company?")) return;
        try {
            const token = localStorage.getItem("token");

            const result = await fetch(`http://localhost:5000/api/company/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            });
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Faild delete Comopany");
            }
            setCompany(prev => prev.filter(comp => String(comp.company_id) !== String(id)));

        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }
    };


    return (
        <div className="container">
            <div className="home2">
                {error && <div className="alert alert-danger">{error}</div>}
                <h3 className="title1">View Company</h3>
                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>Company Name</th>
                            <th>Industry</th>
                            <th>Owner</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {company.length == 0 ? (
                            <tr>
                                <td colSpan="7" align="center" >Data Not Found</td>
                            </tr>
                        ) : (
                            company.map((camp, index) => {
                                return (
                                    <tr key={camp.company_id}>
                                        <td>{index + 1}</td>
                                        <td>{camp.company_name}</td>
                                        <td>{camp.industry}</td>
                                        <td>{
                                            users.find(u => String(u.user_id) === String(camp.owner_id))?.name || "N/A"
                                        }
                                        </td>
                                        <td>
                                            <Link to={`/update-company/${camp.company_id}`} className="btn btn-success" >Edit</Link>&nbsp;
                                            <button onClick={() => deleteCompany(camp.company_id)} className="btn btn-danger" >Delete</button>
                                        </td>
                                    </tr>
                                )
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default ViewCompany;