import { useEffect, useRef, useState } from "react";
import socket from "../socket/socket";

function Chat() {
    const [msg, setMsg] = useState("");
    const [messages, setMessages] = useState([]);
    const [room, setRoom] = useState(null);

    const chatBoxRef = useRef(null);

    // ✅ REAL USER (LOGIN SE AAYEGA)
    const user = JSON.parse(localStorage.getItem("user"));
    const sender_id = user?.user_id;

    const chats = [
        { id: "chat_1", name: "Ali" },
        { id: "chat_2", name: "Ahmed" },
    ];

    // 🔥 JOIN ROOM + LISTEN MESSAGE
    useEffect(() => {
        if (!room) return;

        setMessages([]);

        socket.emit("join_room", room);

        const handleMessage = (data) => {
            setMessages((prev) => [...prev, data]);
        };

        socket.on("receive_message", handleMessage);

        return () => {
            socket.off("receive_message", handleMessage);
        };
    }, [room]);

    // 🔥 AUTO SCROLL
    useEffect(() => {
        if (chatBoxRef.current) {
            chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
        }
    }, [messages]);

    // 🔥 SEND MESSAGE
    const sendMessage = () => {
        if (!msg.trim() || !room) return;

        socket.emit("send_message", {
            room,
            message: msg,
            sender_id,
        });

        setMsg("");
    };

    return (
        <div style={{ display: "flex", height: "100vh", width: "100%" }}>

            {/* SIDEBAR */}
            <div style={{ width: "220px", background: "#2c3e50", color: "#fff", padding: "10px" }}>
                <h3>Chats</h3>

                {chats.map((chat) => (
                    <button
                        key={chat.id}
                        onClick={() => setRoom(chat.id)}
                        style={{
                            width: "100%",
                            padding: "10px",
                            marginBottom: "10px",
                            background: room === chat.id ? "#1abc9c" : "#3498db",
                            color: "#fff",
                            border: "none",
                            cursor: "pointer"
                        }}
                    >
                        {chat.name}
                    </button>
                ))}
            </div>

            {/* CHAT AREA */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>

                <div style={{ padding: "10px", background: "#ecf0f1" }}>
                    <h2>Chat</h2>
                </div>

                {/* MESSAGES */}
                <div
                    ref={chatBoxRef}
                    style={{
                        flex: 1,
                        overflowY: "auto",
                        padding: "10px",
                        display: "flex",
                        flexDirection: "column",
                        background: "#f5f5f5"
                    }}
                >
                    {!room && <p>Select a chat</p>}

                    {messages.map((m, i) => (
                        <div
                            key={i}
                            style={{
                                alignSelf: m.sender_id === sender_id ? "flex-end" : "flex-start",
                                background: m.sender_id === sender_id ? "#DCF8C6" : "#fff",
                                padding: "10px",
                                borderRadius: "10px",
                                margin: "5px",
                                maxWidth: "60%"
                            }}
                        >
                            {m.message}
                        </div>
                    ))}
                </div>

                {/* INPUT */}
                {room && (
                    <div style={{ display: "flex", padding: "10px", borderTop: "1px solid #ccc" }}>
                        <input
                            value={msg}
                            onChange={(e) => setMsg(e.target.value)}
                            style={{ flex: 1, padding: "10px" }}
                        />
                        <button onClick={sendMessage} style={{ padding: "10px" }} className="btn btn-info" >
                            Send
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Chat;



// import { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import socket from "../socket/socket";

// function Chat() {
//     const [msg, setMsg] = useState("");
//     const [messages, setMessages] = useState([]);
//     const [chats, setChats] = useState([]);
//     const [room, setRoom] = useState(null);

//     const chatBoxRef = useRef(null);

//     // 👤 USER
//     const user = JSON.parse(localStorage.getItem("user"));
//     const sender_id = user?.user_id;

//     const token = localStorage.getItem("token");

//     // 🔵 LOAD CHATS
//     useEffect(() => {
//         if (!sender_id) return;

//         axios.get(`http://localhost:5000/api/chat/my-chats/${sender_id}`, {
//             headers: {
//                 Authorization: `Bearer ${token}`
//             }
//         })
//         .then(res => {
//             setChats(res.data || []);
//         })
//         .catch(err => console.log(err));
//     }, []);

//     // 🔵 JOIN ROOM + SOCKET
//     useEffect(() => {
//         if (!room) return;

//         setMessages([]);

//         socket.emit("join_room", room);

//         const handleMessage = (data) => {
//             setMessages(prev => [...prev, data]);
//         };

//         socket.on("receive_message", handleMessage);

//         return () => {
//             socket.off("receive_message", handleMessage);
//         };
//     }, [room]);

//     // 🔵 SCROLL
//     useEffect(() => {
//         if (chatBoxRef.current) {
//             chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
//         }
//     }, [messages]);

//     // 🔵 SEND MESSAGE FIXED
//     const sendMessage = () => {
//         if (!msg.trim() || !room) return;

//         const messageData = {
//             room,
//             message: msg,
//             sender_id
//         };

//         socket.emit("send_message", messageData);

//         // 🔥 instant UI update (IMPORTANT FIX)
//         setMessages(prev => [...prev, messageData]);

//         setMsg("");
//     };

//     return (
//         <div style={{ display: "flex", height: "100vh", width: "100%" }}>

//             {/* 🔵 SIDEBAR */}
//             <div style={{
//                 width: "220px",
//                 background: "#2c3e50",
//                 color: "#fff",
//                 padding: "10px"
//             }}>
//                 <h3>Chats</h3>

//                 {chats.length === 0 && <p>No chats</p>}

//                 {chats.map((chat) => (
//                     <button
//                         key={chat.chat_id}
//                         onClick={() => setRoom(chat.chat_id)}
//                         style={{
//                             width: "100%",
//                             padding: "10px",
//                             marginBottom: "10px",
//                             background: room === chat.chat_id ? "#1abc9c" : "#3498db",
//                             color: "#fff",
//                             border: "none",
//                             cursor: "pointer"
//                         }}
//                     >
//                         {chat.name}
//                     </button>
//                 ))}
//             </div>

//             {/* 🟢 CHAT AREA */}
//             <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>

//                 {/* HEADER */}
//                 <div style={{ padding: "10px", background: "#ecf0f1" }}>
//                     <h2>
//                         {room ? `Room: ${room}` : "Select Chat"}
//                     </h2>
//                 </div>

//                 {/* CHAT BOX */}
//                 <div
//                     ref={chatBoxRef}
//                     style={{
//                         flex: 1,
//                         overflowY: "auto",
//                         padding: "10px",
//                         display: "flex",
//                         flexDirection: "column",
//                         background: "#f5f5f5"
//                     }}
//                 >
//                     {!room && <p>Select a chat to start</p>}

//                     {messages.map((m, i) => (
//                         <div
//                             key={i}
//                             style={{
//                                 alignSelf: m.sender_id === sender_id ? "flex-end" : "flex-start",
//                                 background: m.sender_id === sender_id ? "#DCF8C6" : "#fff",
//                                 padding: "10px",
//                                 borderRadius: "10px",
//                                 margin: "5px",
//                                 maxWidth: "60%"
//                             }}
//                         >
//                             {m.text || m.message}
//                         </div>
//                     ))}
//                 </div>

//                 {/* INPUT */}
//                 {room && (
//                     <div style={{
//                         display: "flex",
//                         padding: "10px",
//                         borderTop: "1px solid #ccc",
//                         background: "#fff"
//                     }}>
//                         <input
//                             value={msg}
//                             onChange={(e) => setMsg(e.target.value)}
//                             style={{ flex: 1, padding: "10px" }}
//                             placeholder="Type message..."
//                         />

//                         <button
//                             onClick={sendMessage}
//                             style={{
//                                 padding: "10px 15px",
//                                 background: "#27ae60",
//                                 color: "#fff",
//                                 border: "none",
//                                 marginLeft: "10px"
//                             }}
//                         >
//                             Send
//                         </button>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// }

// export default Chat;