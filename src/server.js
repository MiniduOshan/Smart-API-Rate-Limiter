require("dotenv").config();

const app = require("./app");

const {
    connectRedis,
    disconnectRedis
} = require("./config/redis");

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await connectRedis();

        const server = app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

        async function shutdown() {
            console.log("Shutting down server...");

            server.close(async () => {
                try {
                    await disconnectRedis();
                    console.log("Redis disconnected.");
                    process.exit(0);
                } catch (error) {
                    console.error("Shutdown error:", error);
                    process.exit(1);
                }
            });
        }

        process.on("SIGINT", shutdown);
        process.on("SIGTERM", shutdown);

    } catch (error) {
        console.error("Unable to start server:", error);
        process.exit(1);
    }
}

startServer();