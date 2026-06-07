import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate, useParams } from "react-router-dom";
const UpdateTransaction = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [deal, setDeal] = useState([]);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({ deal_id: "", amount: "", type: "", status: "", reference_no: "" });

    useEffect(() => {
        const fetchTransaction = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/transaction/${id}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                const data = await result.json();

                if (!result.ok) {
                    throw new Error(data.message || "Failed to fetch transaction");
                }

                setFormData({
                    deal_id: data.deal_id || "",
                    amount: data.amount || "",
                    type: data.type || "",
                    status: data.status || "",
                    reference_no: data.reference_no || "",
                });
            } catch (err) {
                console.error(err);
                setError(err.message);
            }
        };

        fetchTransaction();
    }, [id]);

    const handleEditChanage = async (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }
    const handleUpdate = async (e) => {
        e.preventDefault(); // ✅ FIX

        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/transaction/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            const data = await result.json();

            if (!result.ok) {
                throw new Error(data.message || "transaction update failed");
            }

            alert("Transaction updated successfully");
            navigate("/view-transaction"); // optional redirect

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
                    throw new Error(data.message || "faild to fetch deal");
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
                setLoading(false)
            }
        }
        fetchDeal();
    }, [])

    return (
        <div className="container">
            <div className="home1">
                {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>
                        {error}
                    </div>
                )}
                <h3 className="title1">Update Transaction</h3>
                <form onSubmit={handleUpdate}>
                    <div className="form-group1">
                        <label htmlFor="deal">Deal</label>
                        <select id="dealId" name="dealId" required value={formData.deal_id} onChange={handleEditChanage} >
                            <option value="">Select</option>
                            {deal.length > 0 ? (
                                deal.map((de) => (
                                    <option key={de.deal_id} value={de.deal_id}>{de.title}</option>
                                ))
                            ) : (
                                <option disabled>No Deal available</option>
                            )}

                        </select>
                    </div>

                    <div className="form-group1">
                        <label htmlFor="amount" >Amount</label>
                        <input type="number" name="amount" required placeholder="Enter..." value={formData.amount} onChange={handleEditChanage} />
                    </div>


                    <div className="form-group1">
                        <label htmlFor="amount" >Type</label>
                        <select id="type" name="type" required value={formData.type} onChange={handleEditChanage}>
                            <option value="">Select</option>
                            <option value="payment">Payment</option>
                            <option value="refund">Refund</option>
                        </select>
                    </div>

                    <div className="form-group1">
                        <label htmlFor="status" >status</label>
                        <select id="status" name="status" required value={formData.status} onChange={handleEditChanage}>
                            <option value="">Select</option>
                            <option value="pending">Pending</option>
                            <option value="completed">Completed</option>
                            <option value="failed">Failed</option>
                        </select>
                    </div>

                    <div className="form-group1">
                        <label htmlFor="referenceNo" >Reference No</label>
                        <input type="text" name="referenceNo" required placeholder="Enter..." value={formData.reference_no} onChange={handleEditChanage} />
                    </div>

                    <br />
                    <button type="submit" className="btn3">Update</button>

                </form>

            </div>
        </div>
    );
};

export default UpdateTransaction;