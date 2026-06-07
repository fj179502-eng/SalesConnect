import React, { useState, useEffect, use } from "react";
import "./style/style.css";
import { useNavigate, useParams } from "react-router-dom";

const UpdateChatParticipant = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [user, setUser] = useState([]);
    const [chat, setChat] = useState([]);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({ chat_id: "", user_id: "" });

    useEffect(() => {
        const fetchChatParticipant = async () => {
            try {
                const token = localStorage.getItem("token");

                const result = await fetch(`http://localhost:5000/api/chatParticipant/${id}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                const data = await result.json();

                if (!result.ok) {
                    throw new Error(data.message || "Failed to fetch data");
                }

                setFormData({
                    chat_id: data.chat_id || "",
                    user_id: data.user_id || "",
                });

            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchChatParticipant();
    }, [id]);

    const handleEditChanage = async (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/chatParticipant/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData)
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "chat participant update faild");
            }
            alert("chat participant update succesfully");
            navigate("/view-chatParticipant");
        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        const fetchChat = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/chat`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch chat");
                }
                if (Array.isArray(data)) {
                    setChat(data);
                }
                else if (Array.isArray(data.data)) {
                    setChat(data.data);
                }
                else {
                    setChat([])
                }
            }
            catch (err) {
                console.error(err);
                setError(err.message);
            }
        }
        fetchChat();
    }, []);


    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/user`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch user");
                }
                if (Array.isArray(data)) {
                    setUser(data);
                }
                else if (Array.isArray(data.data)) {
                    setUser(data.data);
                }
                else {
                    setUser([])
                }
            }
            catch (err) {
                console.error(err);
                setError(err.message);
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
                <h3 className="title1">Update Chat Participant</h3>
                <form onSubmit={handleUpdate}>

                    <div className="form-group1">
                        <label className="chat" >Chat</label>
                        <select id="chat_id" name="chat_id" required value={formData.chat_id} onChange={handleEditChanage}>
                            <option value="">Select</option>
                            {chat.length > 0 ? (
                                chat.map((cha) => (
                                    <option key={cha.chat_id} value={cha.chat_id}>{cha.name}</option>
                                ))
                            ) : (
                                <option disabled>No Chat available</option>
                            )}
                        </select>
                    </div>

                    <div className="form-group1">
                        <label className="user" >User</label>
                        <select id="user_id" name="user_id" required value={formData.user_id} onChange={handleEditChanage}>
                            <option value="">Select</option>
                            {user.length > 0 ? (
                                user.map((u) => (
                                    <option key={u.user_id} value={u.user_id}>{u.name}</option>
                                ))
                            ) : (
                                <option disabled>No User available</option>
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
export default UpdateChatParticipant;