const express = require("express");

const apiRoutes = require("./routes/apiRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        status: "success",
        name: "Smart API Rate Limiter",
        version: "1.0.0",
        message: "API service is running"
    });
});

app.use("/api", apiRoutes);

app.use("/api/analytics", analyticsRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: "Route not found"
    });
});

// General error handler
app.use((error, req, res, next) => {
    console.error(error);

    res.status(500).json({
        status: "error",
        message: "Internal server error"
    });
});

module.exports = app;