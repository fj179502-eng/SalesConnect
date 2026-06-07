import React, { useState, useEffect } from "react";
import "./style/style.css";
import { Link } from "react-router-dom";

const ViewMessage = () => {
    const [message, setMessage] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [chat, setChat] = useState([]);
    const [user, setUser] = useState([]);

    useEffect(() => {
        const fetchMessage = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/message`, {
                    method: "GET",
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "faild to fetch message data");
                }
                if (Array.isArray(data)) {
                    setMessage(data);
                }
                else if (Array.isArray(data.data)) {
                    setMessage(data.data);
                }
                else {
                    setMessage([]);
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
        fetchMessage();
    }, []);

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


    const deleteMessage = async (id) => {
        if (!window.confirm("Are you sure you want to delete this message?")) return;

        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/message/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "message delete failed");
            }
            setMessage(prev => prev.filter(mess => String(mess.message_id) !== String(id)));
        } catch (err) {
            console.error(err);
            setError(err.message);
        }
    };


    return (
        <div className="container">
            <div className="home2">
                {error && <div className="alert alert-danger">{error}</div>}
                <h3 className="title1">View Message</h3>
                <table className="table table-bordered table-striped">
                    <thead className="table-dark" >
                        <tr>
                            <th>Sno#</th>
                            <th>Chat</th>
                            <th>Send</th>
                            <th>Text</th>
                            <th>Attachment</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {message.length == 0 ? (
                            <tr>
                                <td colSpan="7" align="center">Data is not found</td>
                            </tr>
                        ) : (
                            message.map((mess, index) => {
                                return (
                                    <tr key={mess.message_id}>
                                        <td>{index + 1}</td>
                                        <td>
                                            {
                                                chat.find(cha => String(cha.chat_id) === String(mess.chat_id))?.name || "N/A"
                                            }
                                        </td>
                                        <td>
                                            {
                                                user.find(u => String(u.user_id) === String(mess.sender_id))?.name || "N/A"
                                            }
                                        </td>
                                        <td>{mess.text}</td>
                                        <td>{mess.attachments}</td>
                                        <td>
                                            <Link to={`/update-message/${mess.message_id}`} className="btn btn-success">Edit</Link> &nbsp;
                                            <button onClick={() => deleteMessage(mess.message_id)} className="btn btn-danger">Delete</button>
                                        </td>

                                    </tr>
                                )
                            })
                        )}
                    </tbody>

                </table>
            </div>
        </div>
    )
}
export default ViewMessage;