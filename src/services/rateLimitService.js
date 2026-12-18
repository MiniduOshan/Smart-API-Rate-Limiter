const { redisClient } = require("../config/redis");

const RATE_LIMIT_SCRIPT = `
    local current = redis.call("INCR", KEYS[1])

    if current == 1 then
        redis.call("PEXPIRE", KEYS[1], ARGV[1])
    end

    local ttl = redis.call("PTTL", KEYS[1])

    return {current, ttl}
`;

async function incrementRequest(key, windowMs) {
    const result = await redisClient.eval(
        RATE_LIMIT_SCRIPT,
        {
            keys: [key],
            arguments: [String(windowMs)]
        }
    );

    return {
        totalRequests: Number(result[0]),
        remainingTime: Math.max(0, Number(result[1]))
    };
}

async function getRequestCount(key) {
    const count = await redisClient.get(key);

    return Number(count || 0);
}

async function resetRequestCount(key) {
    return redisClient.del(key);
}

async function getTotalTrackedKeys() {
    let total = 0;

    for await (const _key of redisClient.scanIterator({
        MATCH: "rate-limit:*",
        COUNT: 100
    })) {
        total++;
    }

    return total;
}

module.exports = {
    incrementRequest,
    getRequestCount,
    resetRequestCount,
    getTotalTrackedKeys
};