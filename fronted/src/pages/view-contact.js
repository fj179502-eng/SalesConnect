import React, { useState, useEffect } from "react";
import "./style/style.css";
import { Link } from "react-router-dom";


const ViewContact = () => {
    const [contact, setContact] = useState([]);
    const [company, setCompany] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchContact = async () => {
            setLoading(true);
            setError(false);
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/contact`, {
                    method: "GET",
                    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch the contact data");
                }
                if (Array.isArray(data)) {
                    setContact(data);
                }
                else if (Array.isArray(data.data)) {
                    setContact(data.data);
                }
                else {
                    setContact([]);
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
        fetchContact();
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

    const deleteContact = async (id) => {
        if (!window.confirm("Are you sure you want to delete a contact?")) return;

        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/contact/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            });

            const data = await result.json();

            if (!result.ok) {
                throw new Error(data.message || "Failed to delete contact");
            }

            setContact(prev => prev.filter(cont => cont.contact_id !== id));

        } catch (err) {
            console.error(err);
            setError(err.message);
        }
    };

    return (
        <div className="container">
            <div className="home2">
                {error && <div className="alert alert-danger">{error}</div>}
                <h3 className="title1">View Contact</h3>

                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Email</th>
                            <th>Company</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {contact.length == 0 ? (
                            <tr>
                                <td colSpan="7" align="center">Data not found</td>
                            </tr>
                        ) : (
                            contact.map((cont, index) => {
                                return (
                                    <tr key={cont.contact_id}>
                                        <td>{index + 1}</td>
                                        <td>{cont.name}</td>
                                        <td>{cont.phone}</td>
                                        <td>{cont.email}</td>
                                        <td>
                                            {
                                                company.find(comp => String(comp.company_id) === String(cont.company_id))?.company_name || "N/A"
                                            }
                                        </td>
                                        <td>
                                            <Link to={`/update-contact/${cont.contact_id}`} className="btn btn-success">Edit</Link>&nbsp;
                                            <button onClick={() => deleteContact(cont.contact_id)} className="btn btn-danger">Delete</button>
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
export default ViewContact