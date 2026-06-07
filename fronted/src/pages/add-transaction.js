import React, { useState, useEffect, use } from "react";
import "./style/style.css";
import { useNavigate } from "react-router-dom";

const AddTransaction = () => {
    const [dealId, setDealId] = useState("");
    const [deal, setDeal] = useState([]);
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("");
    const [status, setStatus] = useState("");
    const [referenceNo, setReferenceNo] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const navigate = useNavigate();

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem("token");
            const body = { deal_id: dealId, amount: amount, type: type, status: status, reference_no: referenceNo };
            const result = await fetch(`http://localhost:5000/api/transaction`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(body)
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Faild to fetch transaction");
            }
            navigate("/view-transaction");
        }
        catch (err) {
            console.error(err);
            setError(err.message);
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
                <h3 className="title1">Add Transaction</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group1">
                        <label htmlFor="deal">Deal</label>
                        <select id="dealId" name="dealId" required value={dealId} onChange={(e) => setDealId(e.target.value)} >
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
                        <input type="number" name="amount" required placeholder="Enter..." value={amount} onChange={(e) => setAmount(e.target.value)} />
                    </div>


                    <div className="form-group1">
                        <label htmlFor="amount" >Type</label>
                        <select id="type" name="type" required value={type} onChange={(e) => setType(e.target.value)}>
                            <option value="">Select</option>
                            <option value="payment">Payment</option>
                            <option value="refund">Refund</option>
                        </select>
                    </div>

                    <div className="form-group1">
                        <label htmlFor="status" >status</label>
                        <select id="status" name="status" required value={status} onChange={(e) => setStatus(e.target.value)}>
                            <option value="">Select</option>
                            <option value="pending">Pending</option>
                            <option value="completed">Completed</option>
                            <option value="failed">Failed</option>
                        </select>
                    </div>

                    <div className="form-group1">
                        <label htmlFor="referenceNo" >Reference No</label>
                        <input type="text" name="referenceNo" required placeholder="Enter..." value={referenceNo} onChange={(e) => setReferenceNo(e.target.value)} />
                    </div>


                    <br />
                    <button type="submit" className="btn1">Add</button>

                </form>

            </div>
        </div>
    );
};
export default AddTransaction;
