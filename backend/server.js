// backend/server.js
// Starts the HTTPS server and handles Socket.IO signaling for WebRTC calls.
// The server does not carry voice audio; it only helps browsers exchange
// offers, answers, ICE candidates, and call state messages.
const express = require("express");
const https = require("https");
const fs = require("fs");
const path = require("path");
const { Server } = require("socket.io");

const app = express();

// Load the local self-signed HTTPS certificate.
// Browsers require HTTPS before allowing microphone access on most networks.
const certPath = path.join(__dirname, "certs", "cert.pem");
const keyPath = path.join(__dirname, "certs", "key.pem");

// Stop early with a helpful message if certificates have not been generated.
if (!fs.existsSync(certPath) || !fs.existsSync(keyPath)) {
    console.error("Certificate files not found in ./certs/");
    console.error("Run: node generate-cert.js");
    process.exit(1);
}

// Create one HTTPS server for both the static frontend and Socket.IO.
const server = https.createServer(
    {
        cert: fs.readFileSync(certPath),
        key: fs.readFileSync(keyPath)
    },
    app
);
const io = new Server(server);

// Serve the separated frontend from frontend/public.
app.use(express.static(path.join(__dirname, "../frontend/public")));

// Maps user display names to their current Socket.IO connection IDs.
let users = {};

io.on("connection", (socket) => {

    // Register a user and broadcast the fresh online list to everyone.
    socket.on("join", (name) => {
        users[name] = socket.id;
        io.emit("user-list", Object.entries(users).map(([name, id]) => ({ name, id })));
    });

    // Forward a WebRTC offer from caller to callee.
    socket.on("call", ({ to, offer }) => {
        const callerName = Object.keys(users).find(name => users[name] === socket.id);
        const calleeId = users[to];
        if (!calleeId) {
            socket.emit("call-error", { message: `${to} is not available` });
            return;
        }
        io.to(calleeId).emit("incoming-call", {
            from: socket.id,
            fromName: callerName,
            offer
        });
    });

    // Forward the callee's WebRTC answer back to the caller.
    socket.on("answer", ({ to, answer }) => {
        io.to(to).emit("call-accepted", answer);
    });

    // Notify the caller that the callee declined the incoming call.
    socket.on("reject-call", ({ to }) => {
        io.to(to).emit("call-rejected", {
            byName: Object.keys(users).find(name => users[name] === socket.id)
        });
    });

    // Notify the peer that this user ended the active call.
    socket.on("hang-up", ({ to }) => {
        io.to(to).emit("peer-hung-up", {
            byName: Object.keys(users).find(name => users[name] === socket.id)
        });
    });

    // Relay ICE candidates so peers can find a working network route.
    socket.on("ice", ({ to, candidate }) => {
        io.to(to).emit("ice", candidate);
    });

    // Remove disconnected users and broadcast the updated online list.
    socket.on("disconnect", () => {
        for (let user in users) {
            if (users[user] === socket.id) {
                delete users[user];
            }
        }
        io.emit("user-list", Object.entries(users).map(([name, id]) => ({ name, id })));
    });
});

// Listen on all network interfaces so other LAN devices can connect.
server.listen(3000, "0.0.0.0", () => {
    console.log("🔒 Secure LAN signaling server running on:");
    console.log("   https://localhost:3000");
    console.log("   https://10.45.163.122:3000");
    console.log("\n⚠ You will see a browser security warning (self-signed cert) — click 'Advanced' → 'Proceed'");
});
