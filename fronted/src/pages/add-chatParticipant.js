import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./style/style.css";
const AddChatParticipant = () => {
    const [chatId, setChatId] = useState("");
    const [chat, setChat] = useState([]);
    const [userId, setUserId] = useState("");
    const [user, setUser] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const onSubmitForm = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const body = { chat_id: chatId, user_id: userId };
            const result = await fetch(`http://localhost:5000/api/chatParticipant`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(body)
            });
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "faild to fetch Chat participant");
            }
            navigate("/view-chatParticipant");
        }
        catch (err) {
            console.error(err);
            setError(err.message);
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
                <h3 className="title1">Add Chat Participant</h3>
                <form onSubmit={onSubmitForm}>

                    <div className="form-group1">
                        <label className="chat" >Chat</label>
                        <select id="chatId" name="chatId" required value={chatId} onChange={(e) => setChatId(e.target.value)}>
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
                        <select id="UserId" name="UserId" required value={userId} onChange={(e) => setUserId(e.target.value)}>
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

                    <button type="submit" className="btn1" >Add</button>

                </form>
            </div>
        </div>
    )
}
export default AddChatParticipant;