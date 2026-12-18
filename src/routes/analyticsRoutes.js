const express = require("express");

const {
    getRequestCount,
    getTotalTrackedKeys
} = require("../services/rateLimitService");

const router = express.Router();

// Get request count for a specific IP
router.get("/client/:ip", async (req, res) => {
    try {
        const key = `rate-limit:general:ip:${req.params.ip}`;

        const count = await getRequestCount(key);

        res.json({
            status: "success",
            client: req.params.ip,
            totalRequests: count
        });
    } catch (error) {
        res.status(500).json({
            status: "error",
            message: "Unable to retrieve client analytics"
        });
    }
});

// Get number of tracked rate-limit keys
router.get("/summary", async (req, res) => {
    try {
        const totalTrackedClients = await getTotalTrackedKeys();

        res.json({
            status: "success",
            analytics: {
                totalTrackedClients
            }
        });
    } catch (error) {
        res.status(500).json({
            status: "error",
            message: "Unable to retrieve analytics"
        });
    }
});

module.exports = router;