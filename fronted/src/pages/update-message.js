import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./style/style.css";

const UpdateMessage = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [message, setMessage] = useState([]);
    const [chat, setChat] = useState([]);
    const [user, setUser] = useState([]);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({ chat_id: "", sender_id: "", text: "", attachments: "" });

    useEffect(() => {
        const fetchMessage = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/message/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "faild to fetch message");
                }
                setFormData({
                    chat_id: data.chat_id || "",
                    sender_id: data.sender_id || "",
                    text: data.text || "",
                    attachments: data.attachments || "",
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
        fetchMessage();
    }, [id]);

    const handleEditChange = async (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/message/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData)
            });
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "message update failed");
            }

            alert("Message update success");
            navigate("/view-message");
        } catch (err) {
            console.error(err);
            setError(err.message);
        }
    };

    useEffect(() => {
        const fetchChat = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/chat`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "faild to fetch chat");
                }
                if (Array.isArray(data)) {
                    setChat(data);
                }
                else if (Array.isArray(data.data)) {
                    setChat(data.data);
                }
                else {
                    setChat([]);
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
        fetchChat();
    }, []);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/user`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "faild to fetch user");
                }
                if (Array.isArray(data)) {
                    setUser(data);
                }
                else if (Array.isArray(data.data)) {
                    setUser(data.data);
                }
                else {
                    setUser([]);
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


    return (
        <div className="container">
            <div className="home1">
                {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>
                        {error}
                    </div>
                )}
                <h3 className="title">Update Message</h3>
                <form onSubmit={handleUpdate}>
                    <div className="form-group1">
                        <label htmlFor="chat">Chat</label>
                        <select id="chat_id" name="chat_id" required value={formData.chat_id} onChange={handleEditChange}>
                            <option value="">Select</option>
                            {chat.length > 0 ? (
                                chat.map((cha) => (
                                    <option key={cha.chat_id} value={cha.chat_id}>{cha.name}</option>
                                ))
                            ) : (
                                <option disabled>No Chat available</option>
                            )
                            }
                        </select>
                    </div>

                    <div className="form-group1">
                        <label htmlFor="send">Send</label>
                        <select id="sender_id" name="sender_id" required value={formData.sender_id} onChange={handleEditChange}>
                            <option value="">Select</option>
                            {user.length > 0 ? (
                                user.map((u) => (
                                    <option key={u.sender_id} value={u.user_id}>{u.name}</option>
                                ))
                            ) : (
                                <option disabled>No User available</option>
                            )
                            }
                        </select>
                    </div>

                    <div className="form-group1">
                        <label htmlFor="text">Text</label>
                        <textarea name="text" required placeholder="Enter..." value={formData.text} onChange={handleEditChange} ></textarea>
                    </div>

                    <div className="form-group1">
                        <label htmlFor="attachment">Attachment</label>
                        <textarea name="attachments" placeholder="Enter..." value={formData.attachments} onChange={handleEditChange} ></textarea>
                    </div>
                    <br />

                    <button type="submit" className='btn3' >Update</button>

                </form>
            </div>
        </div>
    )
}
export default UpdateMessage;