import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./style/style.css";

const UpdateChat = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: "", type: "", last_message_id: "" });

    useEffect(() => {
        const fetchChat = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/chat/${id}`, {
                    method: "GET",
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch te chat data");
                }
                setFormData({
                    name: data.name || "",
                    type: data.type || "",
                    last_message_id: data.last_message_id || "",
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
        fetchChat();
    }, []);


    const handleEditChange = async (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/chat/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData)
            });
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "chat update faild");
            }
            alert("Chat Update Successfully");
            navigate("/view-chat");
        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <div className="container">
            <div className="home1">
                {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>{error}
                    </div>
                )}

                <h3 className="title1">Update Chat</h3>
                <form onSubmit={handleUpdate}>
                    <div className="form-group1">
                        <label htmlFor="name">Name</label>
                        <input type="text" name="name" required placeholder="Enter..." value={formData.name} onChange={handleEditChange} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="name">Type</label>
                        <select id="type" name="type" required value={formData.type} onChange={handleEditChange} >
                            <option value="">Select</option>
                            <option value="private">Private</option>
                            <option value="group" >Group</option>
                        </select>
                    </div>

                    <div className="form-group1">
                        <label htmlFor="name">Last Message ID</label>
                        <input type="text" name="last_message_id" required placeholder="Enter..." value={formData.last_message_id} onChange={handleEditChange} />
                    </div>

                    <br />
                    <button type="submit" className="btn3" >Update</button>

                </form>

            </div>
        </div>
    )
}
export default UpdateChat;