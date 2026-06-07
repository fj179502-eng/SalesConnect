import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate } from "react-router-dom";

const AddContact = () => {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [companyId, setCompanyId] = useState("");
    const [company, setCompany] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const token = localStorage.getItem("token");

            const body = {
                name,
                phone,
                email,
                company_id: companyId
            };

            const result = await fetch(`http://localhost:5000/api/contact`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(body)
            });

            const data = await result.json();

            if (!result.ok) {
                throw new Error(data.message || "Failed to add contact");
            }

            navigate("/view-contact");
        } catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };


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
                <h3 className="title1">Add Contact</h3>

                <form onSubmit={onSubmitForm}>
                    <div className="form-group1">
                        <label htmlFor="name">Name</label>
                        <input type="text" name="name" required placeholder="Enter..." value={name} onChange={(e) => setName(e.target.value)} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="phone">Phone No</label>
                        <input type="text" name="phone" required placeholder="Enter..." value={phone} onChange={(e) => setPhone(e.target.value)} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="email">Email</label>
                        <input type="email" name="email" required placeholder="Eg:abc@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} />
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
                    <br />
                    <button type="submit" className="btn1" >Add</button>


                </form>

            </div>
        </div>
    )

}
export default AddContact;