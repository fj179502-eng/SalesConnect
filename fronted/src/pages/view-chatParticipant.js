import React, { useState, useEffect } from "react";
import "./style/style.css";
import { Link } from "react-router-dom";

const ViewChatParticipant = () => {
    const [chatParticipant, setChatParticipant] = useState([]);
    const [chat, setChat] = useState([]);
    const [user, setUser] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchChatParticipant = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/chatParticipant`, {
                    method: "GET",
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch chat participant");
                }
                if (Array.isArray(data)) {
                    setChatParticipant(data);
                }
                else if (Array.isArray(data.data)) {
                    setChatParticipant(data.data);
                }
                else {
                    setChatParticipant([]);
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
        fetchChatParticipant();
    }, []);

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

    const deleteChatparticipant = async (id) => {
        if (!window.confirm("Are you sure you went to delete the chat participant")) return;

        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/chatParticipant/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            })
            setChatParticipant(prev => prev.filter(participant => (String(participant.participant_id) !== String(id))));
        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }

    }



    return (
        <div className="container">
            <div className="home2">
                {error && <div className="alert alert-danger">{error}</div>}
                <h3 className="title1">View Chat Participant</h3>

                <table className="table table-bordered table-striped">
                    <thead className="table-dark" >
                        <tr>
                            <th>Sno#</th>
                            <th>Chat</th>
                            <th>User</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {chatParticipant.length == 0 ? (
                            <tr>
                                <td colSpan="7" align="center">Data not found</td>
                            </tr>
                        ) : (
                            chatParticipant.map((participant, index) => {
                                return (
                                    <tr key={participant.participant_id} >
                                        <td>{index + 1}</td>
                                        <td>
                                            {
                                                chat.find(ch => String(ch.chat_id) === String(participant.chat_id))?.name || "N/A"
                                            }
                                        </td>
                                        <td>
                                            {
                                                user.find(u => String(u.user_id) === String(participant.user_id))?.name || "N/A"
                                            }
                                        </td>
                                        <td>
                                            <Link to={`/update-chatParticipant/${participant.participant_id}`} className="btn btn-success">Edit</Link>&nbsp;
                                            <button className="btn btn-danger" onClick={() => deleteChatparticipant(participant.participant_id)}>Delete</button>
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
export default ViewChatParticipant;