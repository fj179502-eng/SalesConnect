import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./style/style.css";

const ViewDeal = () => {
    const [deals, setDeals] = useState([]);
    const [users, setUsers] = useState([]);
    const [company, setCompany] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({ title: "", company_id: "", assigned_to: "", status: "", value: "" });

    useEffect(() => {
        const fetchDeal = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/deal`, {
                    method: "GET",
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch Deal");
                }
                if (Array.isArray(data)) {
                    setDeals(data);
                }
                else if (Array.isArray(data.data)) {
                    setDeals(data.data);
                }
                else {
                    setDeals([]);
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


    const deleteDeal = async (id) => {
        if (!window.confirm("Are you sure you want to delete a deal?")) return;
        try {
            const token = localStorage.getItem("token");

            const result = await fetch(`http://localhost:5000/api/deal/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            });
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Faild delete deal");
            }
            setDeals(prev => prev.filter(del => String(del.deal_id) !== String(id)));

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
                <h3 className="title1">View Deal</h3>
                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>Title</th>
                            <th>Company Name</th>
                            <th>Assigned To</th>
                            <th>Status</th>
                            <th>Stage</th>
                            <th>Value</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {deals.length == 0 ? (
                            <tr>
                                <td colSpan="7" align="center" >Data Not Found</td>
                            </tr>
                        ) : (
                            deals.map((del, index) => {
                                return (
                                    <tr key={del.deal_id}>
                                        <td>{index + 1}</td>
                                        <td>{del.title}</td>
                                        <td>
                                            {company.find(c => String(c.company_id) === String(del.company_id))?.company_name || "N/A"}
                                        </td>
                                        <td>{
                                            users.find(u => String(u.user_id) === String(del.assigned_to))?.name || "N/A"
                                        }
                                        </td>
                                        <td>{del.status}</td>
                                        <td>{del.stage}</td>
                                        <td>{del.value}</td>
                                        <td>
                                            <Link to={`/update-deal/${del.deal_id}`} className="btn btn-success" >Edit</Link>&nbsp;
                                            <button onClick={() => deleteDeal(del.deal_id)} className="btn btn-danger" >Delete</button>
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
};

export default ViewDeal;