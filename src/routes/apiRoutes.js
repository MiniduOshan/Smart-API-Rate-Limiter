const express = require("express");

const router = express.Router();

// Health check
router.get("/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "API is healthy",
        timestamp: new Date().toISOString()
    });
});

// Test endpoint
router.get("/test", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Test API endpoint working"
    });
});

module.exports = router;