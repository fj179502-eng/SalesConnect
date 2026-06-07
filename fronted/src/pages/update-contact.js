import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate, useParams } from "react-router-dom";

const UpdateContact = () => {
    const { id } = useParams();
    const [contact, setContact] = useState([]);
    const [company, setCompany] = useState([]);
    const [loding, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: "", phone: "", email: "", company_id: "" });

    useEffect(() => {
        const fetchContact = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/contact/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch contact");
                }
                setFormData({
                    name: data.name || "",
                    phone: data.phone || "",
                    email: data.email || "",
                    company_id: data.company_id || "",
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
        fetchContact();
    }, [id]);

    const handleEditChanage = async (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/contact/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData)
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Contact update faild");
            }
            alert("Contact update Successflly");
            navigate("/view-contact");
        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }
    }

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
                <h3 className="title1">Update Contact</h3>

                <form onSubmit={handleUpdate}>
                    <div className="form-group1">
                        <label htmlFor="name">Name</label>
                        <input type="text" name="name" required placeholder="Enter..." value={formData.name} onChange={handleEditChanage} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="phone">Phone No</label>
                        <input type="text" name="phone" required placeholder="Enter..." value={formData.phone} onChange={handleEditChanage} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="email">Email</label>
                        <input type="email" name="email" required placeholder="Eg:abc@gmail.com" value={formData.email} onChange={handleEditChanage} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor='companyName'>Company Name</label>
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
                    <br />
                    <button type="submit" className="btn3" >Update</button>


                </form>

            </div>
        </div>
    )


}
export default UpdateContact;