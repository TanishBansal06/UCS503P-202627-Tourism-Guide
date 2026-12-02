const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });
require("dotenv").config();

const connectDB = require("./config/database");

const app = express();

const authRouter = require("./routes/auth");
const placeRouter = require("./routes/place");
const guideRouter = require("./routes/guide");
const bookingRouter = require("./routes/booking");
const reviewRouter = require("./routes/review");
const chatRouter = require("./routes/chat");
const storyRouter = require("./routes/story");

// Trust reverse proxy (Railway / cloud load balancers)
app.set("trust proxy", 1);

// Middlewares
app.use(cors({
    origin: true,
    credentials: true
}));
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Structured HTTP request logger for Railway / production logs
app.use((req, res, next) => {
    const start = Date.now();
    res.on("finish", () => {
        const ms = Date.now() - start;
        const ts = new Date().toISOString();
        console.log(`[${ts}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${ms}ms`);
    });
    next();
});

// Serve static web frontend
app.use(express.static(path.join(__dirname, "../public")));

// API and App Routers
app.use("/", authRouter);
app.use("/", placeRouter);
app.use("/", guideRouter);
app.use("/", bookingRouter);
app.use("/", reviewRouter);
app.use("/", chatRouter);
app.use("/", storyRouter);

// Health check endpoint
app.get(["/api/health", "/health"], (req, res) => {
    const { isMongoConnected, store } = require("./Models");
    res.json({
        status: "online",
        service: "Tourism Guide Planner API",
        version: "2.0.0",
        databaseMode: isMongoConnected() ? "MongoDB Atlas/Server" : "Embedded Local Database",
        stats: {
            places: store.historicalPlaces ? store.historicalPlaces.length : 0,
            guides: store.users ? store.users.filter(u => u.role === "guide").length : 0,
            tourists: store.users ? store.users.filter(u => u.role === "tourist").length : 0,
            bookings: store.bookings ? store.bookings.length : 0,
            stories: store.stories ? store.stories.length : 0
        },
        aiChatbot: {
            status: "active",
            groqConfigured: !!(process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== "paste_your_real_key_here"),
            offlineGroundedFallback: "enabled"
        },
        timestamp: new Date().toISOString()
    });
});

// Fallback to index.html for SPA routing (Express 5 compatible)
app.use((req, res, next) => {
    if (req.method !== "GET") return next();
    if (
        req.path.startsWith("/api") ||
        req.path.startsWith("/places") ||
        req.path.startsWith("/guides") ||
        req.path.startsWith("/bookings") ||
        req.path.startsWith("/reviews") ||
        req.path.startsWith("/stories") ||
        req.path.startsWith("/chat")
    ) {
        return res.status(404).json({ error: "Endpoint not found" });
    }
    const indexPath = path.join(__dirname, "../public/index.html");
    res.sendFile(indexPath, (err) => {
        if (err) {
            res.status(200).send("Tourism Guide Planner API is running! Frontend is being prepared.");
        }
    });
});

// Global error handler for clean error logging
app.use((err, req, res, next) => {
    console.error(`[${new Date().toISOString()}] ERROR ${req.method} ${req.originalUrl}:`, err.stack || err.message);
    if (res.headersSent) return next(err);
    res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
});

const PORT = process.env.PORT || 7777;
const HOST = process.env.HOST || "0.0.0.0";

let server;

connectDB()
    .then(({ mode }) => {
        server = app.listen(PORT, HOST, () => {
            console.log("==================================================");
            console.log(`🌍 Tourism Guide Planner is RUNNING on http://${HOST}:${PORT}`);
            console.log(`📦 Database Mode: ${mode === "mongo" ? "MongoDB Atlas" : "Embedded Local Data Store (No Setup Needed)"}`);
            console.log(`🤖 AI Chatbot: Active (Endpoints: /api/chat & /chat)`);
            console.log(`🖥️ Web Interface: Available at http://localhost:${PORT}`);
            console.log("==================================================");
        });
    })
    .catch((err) => {
        console.error(`[${new Date().toISOString()}] Critical server startup error:`, err);
        process.exit(1);
    });

// Graceful shutdown for Railway SIGTERM/SIGINT
function shutdown(signal) {
    console.log(`[${new Date().toISOString()}] Received ${signal}. Shutting down gracefully...`);
    const closeMongoose = () => {
        const mongoose = require("mongoose");
        if (mongoose.connection && mongoose.connection.readyState !== 0) {
            return mongoose.connection.close();
        }
        return Promise.resolve();
    };

    if (server) {
        server.close(async () => {
            await closeMongoose().catch(() => {});
            console.log(`[${new Date().toISOString()}] Server closed cleanly.`);
            process.exit(0);
        });
    } else {
        closeMongoose().finally(() => process.exit(0));
    }
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("unhandledRejection", (reason) => {
    console.error(`[${new Date().toISOString()}] Unhandled Rejection:`, reason);
});

module.exports = app;
