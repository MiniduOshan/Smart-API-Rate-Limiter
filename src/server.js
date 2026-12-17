const express = require("express");
const apiRoutes = require("./routes/apiRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Smart API Rate Limiter is running",
        version: "1.0.0"
    });
});

// API routes
app.use("/api", apiRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: "Route not found"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

module.exports = app;