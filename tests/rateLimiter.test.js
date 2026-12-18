jest.mock("../src/services/rateLimitService", () => ({
    incrementRequest: jest.fn()
}));

const request = require("supertest");
const app = require("../src/app");

const {
    incrementRequest
} = require("../src/services/rateLimitService");

describe("Smart API Rate Limiter", () => {
    beforeEach(() => {
        jest.clearAllMocks();

        incrementRequest.mockResolvedValue({
            totalRequests: 1,
            remainingTime: 60000
        });
    });

    test("GET / should return API information", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.body.name).toBe("Smart API Rate Limiter");
    });

    test("GET /api/health should return healthy status", async () => {
        const response = await request(app).get("/api/health");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("success");
    });

    test("Should allow requests within the limit", async () => {
        const response = await request(app).get("/api/test");

        expect(response.statusCode).toBe(200);
        expect(response.headers["ratelimit-limit"]).toBe("10");
        expect(response.headers["ratelimit-remaining"]).toBe("9");
    });

    test("Should reject requests exceeding the limit", async () => {
        incrementRequest.mockResolvedValue({
            totalRequests: 11,
            remainingTime: 30000
        });

        const response = await request(app).get("/api/test");

        expect(response.statusCode).toBe(429);
        expect(response.body.status).toBe("error");
        expect(response.headers["retry-after"]).toBe("30");
    });

    test("Should return 503 if Redis is unavailable", async () => {
        incrementRequest.mockRejectedValue(
            new Error("Redis unavailable")
        );

        const response = await request(app).get("/api/test");

        expect(response.statusCode).toBe(503);
    });

    test("Should return 404 for unknown routes", async () => {
        const response = await request(app).get("/unknown");

        expect(response.statusCode).toBe(404);
    });
});