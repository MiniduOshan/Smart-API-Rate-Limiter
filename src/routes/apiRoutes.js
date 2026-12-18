const express = require("express");

const rateLimiter = require("../middleware/rateLimiter");

const router = express.Router();

// General API: 10 requests per minute
const generalLimiter = rateLimiter({
    windowMs: 60 * 1000,
    maxRequests: 10,
    keyPrefix: "general"
});

// Premium API: 100 requests per minute
const premiumLimiter = rateLimiter({
    windowMs: 60 * 1000,
    maxRequests: 100,
    keyPrefix: "premium"
});

// Strict API: 5 requests per minute
const strictLimiter = rateLimiter({
    windowMs: 60 * 1000,
    maxRequests: 5,
    keyPrefix: "strict"
});

// General endpoint
router.get("/test", generalLimiter, (req, res) => {
    res.json({
        status: "success",
        message: "General API endpoint working",
        limit: 10
    });
});

// Premium endpoint
router.get("/premium", premiumLimiter, (req, res) => {
    res.json({
        status: "success",
        message: "Premium API endpoint working",
        limit: 100
    });
});

// Strict endpoint
router.get("/strict", strictLimiter, (req, res) => {
    res.json({
        status: "success",
        message: "Strict API endpoint working",
        limit: 5
    });
});

// Health check
router.get("/health", (req, res) => {
    res.json({
        status: "success",
        message: "API is healthy",
        timestamp: new Date().toISOString()
    });
});

module.exports = router;