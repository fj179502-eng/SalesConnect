import React, { useState } from "react";
import "./style/style.css";
import { useNavigate } from "react-router-dom";
const AddChat = () => {
    const [name, setName] = useState("");
    const [type, setType] = useState("");
    const [lastMessageId, setLastMessageId] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const onSubmitForm = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const body = { name: name, type: type, last_message_id: lastMessageId };
            const result = await fetch(`http://localhost:5000/api/chat`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(body),
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Faild to fetch data");
            }
            navigate("/view-chat");
        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }
    }

    return (
        <div className="container">
            <div className="home1">
                {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>{error}
                    </div>
                )}

                <h3 className="title1">Add Chat</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group1">
                        <label htmlFor="name">Name</label>
                        <input type="text" name="name" required placeholder="Enter..." value={name} onChange={(e) => setName(e.target.value)} />
                    </div>

                    <div className="form-group1">
                        <label htmlFor="name">Type</label>
                        <select id="type" name="type" required value={type} onChange={(e) => setType(e.target.value)} >
                            <option value="">Select</option>
                            <option value="private">Private</option>
                            <option value="group" >Group</option>
                        </select>
                    </div>

                    <div className="form-group1">
                        <label htmlFor="name">Last Message ID</label>
                        <input type="text" name="last_message_id" required placeholder="Enter..." value={lastMessageId} onChange={(e) => setLastMessageId(e.target.value)} />
                    </div>

                    <br />
                    <button type="submit" className="btn1" >Add</button>

                </form>

            </div>
        </div>
    )
}
export default AddChat;