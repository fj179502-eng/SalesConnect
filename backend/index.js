import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";

import authRoute from "./route/authRoute.js";
import companyRoute from "./route/companyRoute.js";
import dealRoute from "./route/dealRoute.js";
import transactionRoute from "./route/transactionsRoute.js";
import contactRoute from "./route/contactRoute.js";
import chatRoute from "./route/chatRoute.js";
import chatParticipantRoute from "./route/chatParticipantRoute.js";
import messageRoute from "./route/messageRoute.js";
import activityLogRoute from "./route/activityLogRoute.js";
import dashboardRoute from "./route/dashboardRoute.js";
import taskRoute from "./route/taskRoute.js";
import notificationRoute from "./route/notificationRoute.js";
import fileRoute from "./route/fileRoute.js";
import tagRoute from "./route/tagsRoute.js";
import dealtagRoute from "./route/dealtagRoute.js";
import forgetRoute from "./route/forgetRoute.js";
import resetPasswordRoute from "./route/resetPasswordRoute.js";

import { createMessage } from "./services/messageService.js";

const PORT = process.env.PORT || 5000;

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: { origin: "*" },
});

app.use(express.json());
app.use(cors());

// ROUTES
app.use("/api", authRoute);
app.use("/api/company", companyRoute);
app.use("/api/deal", dealRoute);
app.use("/api/transaction", transactionRoute);
app.use("/api/contact", contactRoute);
app.use("/api/chat", chatRoute);
app.use("/api/chatParticipant", chatParticipantRoute);
app.use("/api/message", messageRoute);
app.use("/api/activity", activityLogRoute);
app.use("/api/dashboard", dashboardRoute);
app.use("/api/task", taskRoute);
app.use("/api/notification", notificationRoute);
app.use("/api/file", fileRoute);
app.use("/api/tag", tagRoute);
app.use("/api/dealtag", dealtagRoute);
app.use("/api/forget-password", forgetRoute);
app.use("/api/reset-password", resetPasswordRoute);

// ================= SOCKET =================
io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("join_room", (room) => {
        socket.join(room);
        console.log(`Joined room: ${room}`);
    });

    // socket.on("send_message", async (data) => {
    //     try {
    //         const { room, message, sender_id } = data;

    //         const chat_id = Number(room);

    //         if (!chat_id || !message || !sender_id) return;

    //         const savedMessage = await createMessage({
    //             chat_id,
    //             sender_id,
    //             text: message,
    //             attachments: []
    //         });

    //         const response = {
    //             message_id: savedMessage.message_id,
    //             chat_id: savedMessage.chat_id,
    //             sender_id: savedMessage.sender_id,
    //             text: savedMessage.text,
    //             created_at: savedMessage.created_at
    //         };

    //         io.to(room).emit("receive_message", response);

    //     } catch (err) {
    //         console.error("Socket Error:", err);
    //     }
    // });
    socket.on("send_message", async (data) => {
    try {
        const { room, message, sender_id } = data;

        // 🔥 FIX: extract numeric id
        const chat_id = parseInt(room.replace("chat_", ""));

        if (!chat_id || !message || !sender_id) return;

        const savedMessage = await createMessage({
            chat_id,
            sender_id,
            text: message,
            attachments: []
        });

        io.to(room).emit("receive_message", {
            message_id: savedMessage.message_id,
            chat_id: savedMessage.chat_id,
            sender_id: savedMessage.sender_id,
            text: savedMessage.text,
            created_at: savedMessage.created_at
        });

    } catch (err) {
        console.error("Socket Error:", err);
    }
});

 socket.on("mark_read", async ({ chat_id, user_id }) => {
        try {
            await pool.query(
                "UPDATE messages SET is_read=true WHERE chat_id=$1 AND sender_id != $2",
                [chat_id, user_id]
            );
        } catch (err) {
            console.error(err);
        }
    });


    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

// SERVER START
server.listen(PORT, () => {
    console.log(`Server running: http://localhost:${PORT}`);
});