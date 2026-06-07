import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./style/style.css";
const AddMessage = () => {
    const [chatId, setChatId] = useState("");
    const [sendId, setSendId] = useState("");
    const [user, setUser] = useState([]);
    const [chat, setChat] = useState([]);
    const [text, setText] = useState("");
    const [attachment, setAttachment] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem("token");
            const body = { chat_id: chatId, sender_id: sendId, text: text, attachments: attachment };
            const result = await fetch(`http://localhost:5000/api/message`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(body)
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Faild to fetch data");
            }
            navigate("/view-message");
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
                <h3 className="title">Add Message</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group1">
                        <label htmlFor="chat">Chat</label>
                        <select id="chatId" name="chatId" required value={chatId} onChange={(e) => setChatId(e.target.value)}>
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
                        <select id="sendId" name="sendId" required value={sendId} onChange={(e) => setSendId(e.target.value)}>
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
                        <textarea name="text" required placeholder="Enter..." value={text} onChange={(e) => setText(e.target.value)} ></textarea>
                    </div>

                    <div className="form-group1">
                        <label htmlFor="attachment">Attachment</label>
                        <textarea name="text" required placeholder="Enter..." value={attachment} onChange={(e) => setAttachment(e.target.value)} ></textarea>
                    </div>
                    <br />

                    <button type="submit" className="btn1">Add</button>

                </form>
            </div>
        </div>
    )
}
export default AddMessage;