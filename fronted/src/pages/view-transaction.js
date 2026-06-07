import React, { useState, useEffect } from "react";
import "./style/style.css";
import { Link } from "react-router-dom";

const ViewTransaction = () => {
    const [Transaction, setTransaction] = useState([]);
    const [deal, setDeal] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTransaction = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/transaction`, {
                    method: "GET",
                    headers: { Authorization: `Bearer ${token}` },
                });
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Failed to fetch transaction data");
                }
                if (Array.isArray(data)) {
                    setTransaction(data);
                } else if (Array.isArray(data.data)) {
                    setTransaction(data.data);
                } else {
                    setTransaction([]);
                }
            } catch (err) {
                console.error(err);
                setError(err.message);
            }
        };
        fetchTransaction();
    }, []);

    const deleteTransaction = async (id) => {
        if (!window.confirm("Are you sure you want to delete this transaction?")) return;

        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/transaction/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Transaction delete failed");
            }
            setTransaction(prev => prev.filter(tran => String(tran.transaction_id) !== String(id)));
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
                    headers: { Authorization: `Bearer ${token}` },
                });
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Failed to fetch deal");
                }
                if (Array.isArray(data)) {
                    setDeal(data);
                } else if (Array.isArray(data.data)) {
                    setDeal(data.data);
                } else {
                    setDeal([]);
                }
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchDeal();
    }, []);

    return (
        <div className="container">
            <div className="home2">
                {error && <div className="alert alert-danger">{error}</div>}
                <h3 className="title1">View Transaction</h3>
                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>Deal</th>
                            <th>Amount</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th>Reference No</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    {/* FIX: <tobdy> → <tbody> — yahi main bug tha */}
                    <tbody>
                        {Transaction.length === 0 ? (
                            <tr>
                                <td colSpan="5" align="center">Data not found</td>
                            </tr>
                        ) : (
                            Transaction.map((tran, index) => (
                                <tr key={tran.transaction_id}>
                                    <td>{index + 1}</td>
                                    <td>
                                        {deal.find(d => String(d.deal_id) === String(tran.deal_id))?.title || "N/A"}
                                    </td>
                                    <td>{tran.amount}</td>
                                    <td>{tran.type}</td>
                                    <td>{tran.status}</td>
                                    <td>{tran.reference_no}</td>
                                    <td>
                                        <Link to={`/update-transaction/${tran.transaction_id}`} className="btn btn-success">Edit</Link>
                                        &nbsp;
                                        <button onClick={() => deleteTransaction(tran.transaction_id)} className="btn btn-danger">Delete</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ViewTransaction;