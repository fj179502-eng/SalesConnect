import React, { useState, useEffect } from "react";
import "./style/style.css";
import { Link } from "react-router-dom";

const ViewChat = () => {
    const [chat, setChat] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchChat = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/chat`, {
                    method: "GET",
                    headers: { Authorization: `Bearer ${token}` },

                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Fialdtofetcj the contact add");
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
                setError(err.message)
            }
        }
        fetchChat();

    }, []);

    const deleteChat = async (id) => {
        if (!window.confirm("Are you sure you want to delete a chat?")) return;

        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/chat/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            });

            const data = await result.json();

            if (!result.ok) {
                throw new Error(data.message || "Failed to delete chat");
            }

            setChat(prev => prev.filter(cha => cha.chat_id !== id));

        } catch (err) {
            console.error(err);
            setError(err.message);
        }
    };


    return (
        <div className="container">
            <div className="home2">
                {error && <div className="alert alert-danger">{error}</div>}
                <h3 className="title1">View Chat</h3>

                <table className="table table-bordered table-stripd">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>Name</th>
                            <th>Type</th>
                            <th>Last Message Id</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {chat.length == 0 ? (
                            <tr>
                                <td colSpan="7" align="center">Data not found</td>
                            </tr>
                        ) : (
                            chat.map((cha, index) => {
                                return (
                                    <tr key={cha.chat_id}>
                                        <td> {index + 1} </td>
                                        <td>{cha.name}</td>
                                        <td>{cha.type}</td>
                                        <td>{cha.last_message_id}</td>
                                        <td>
                                            <Link to={`/update-chat/${cha.chat_id}`} className="btn btn-success">Edit</Link>&nbsp;
                                            <button onClick={() => deleteChat(cha.chat_id)} className="btn btn-danger" >Delete</button>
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
export default ViewChat;