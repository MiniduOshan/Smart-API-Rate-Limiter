const {
    incrementRequest
} = require("../services/rateLimitService");

const getClientIdentifier = require("../utils/getClientIdentifier");

function rateLimiter(options = {}) {
    const {
        windowMs = 60000,
        maxRequests = 10,
        keyPrefix = "general"
    } = options;

    if (!Number.isInteger(windowMs) || windowMs <= 0) {
        throw new Error("windowMs must be a positive integer.");
    }

    if (!Number.isInteger(maxRequests) || maxRequests <= 0) {
        throw new Error("maxRequests must be a positive integer.");
    }

    return async (req, res, next) => {
        try {
            const identifier = getClientIdentifier(req);
            const key = `rate-limit:${keyPrefix}:${identifier}`;

            const result = await incrementRequest(key, windowMs);

            const remaining = Math.max(
                0,
                maxRequests - result.totalRequests
            );

            const resetSeconds = Math.ceil(
                result.remainingTime / 1000
            );

            res.setHeader("RateLimit-Limit", maxRequests);
            res.setHeader("RateLimit-Remaining", remaining);
            res.setHeader("RateLimit-Reset", resetSeconds);

            if (result.totalRequests > maxRequests) {
                res.setHeader("Retry-After", resetSeconds);

                return res.status(429).json({
                    status: "error",
                    message: "Too many requests. Please try again later.",
                    limit: maxRequests,
                    remaining: 0,
                    retryAfter: resetSeconds
                });
            }

            next();
        } catch (error) {
            console.error("Rate limiter error:", error);

            // Fail closed: don't allow an unprotected request
            // when Redis is unavailable.
            return res.status(503).json({
                status: "error",
                message: "Rate limiting service is temporarily unavailable."
            });
        }
    };
}

module.exports = rateLimiter;