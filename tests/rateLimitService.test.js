jest.mock("../src/config/redis", () => ({
    redisClient: {
        eval: jest.fn(),
        get: jest.fn(),
        del: jest.fn(),
        scanIterator: jest.fn()
    }
}));

const { redisClient } = require("../src/config/redis");

const {
    incrementRequest,
    getRequestCount,
    resetRequestCount
} = require("../src/services/rateLimitService");

describe("Rate Limit Service", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("Should increment request count", async () => {
        redisClient.eval.mockResolvedValue([3, 45000]);

        const result = await incrementRequest(
            "rate-limit:test:ip:127.0.0.1",
            60000
        );

        expect(result.totalRequests).toBe(3);
        expect(result.remainingTime).toBe(45000);
    });

    test("Should retrieve request count", async () => {
        redisClient.get.mockResolvedValue("5");

        const result = await getRequestCount("test-key");

        expect(result).toBe(5);
    });

    test("Should return zero when no request count exists", async () => {
        redisClient.get.mockResolvedValue(null);

        const result = await getRequestCount("test-key");

        expect(result).toBe(0);
    });

    test("Should reset request count", async () => {
        redisClient.del.mockResolvedValue(1);

        const result = await resetRequestCount("test-key");

        expect(result).toBe(1);
        expect(redisClient.del).toHaveBeenCalledWith("test-key");
    });
});