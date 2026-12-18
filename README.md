# Smart API Rate Limiter

A Redis-powered API rate-limiting service built using Node.js and Express.js. It controls incoming API traffic, tracks client requests, and protects backend services from excessive requests.

## Features

- IP-based request tracking.
- User-based request identification support.
- Redis-backed request counters.
- Atomic request counting using Redis Lua scripts.
- Configurable request limits and time windows.
- Different rate limits for different API routes.
- Standard rate-limit response headers.
- HTTP 429 responses when limits are exceeded.
- API usage analytics endpoints.
- Automated tests using Jest and Supertest.
- Docker and Docker Compose support.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API framework |
| Redis | Request tracking and storage |
| Jest | Automated testing |
| Supertest | HTTP endpoint testing |
| Docker | Containerization |

## Project Structure

```text
smart-api-rate-limiter/
├── src/
│   ├── config/
│   ├── middleware/
│   ├── services/
│   ├── routes/
│   ├── utils/
│   ├── app.js
│   └── server.js
├── tests/
├── .env.example
├── .gitignore
├── package.json
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/MiniduOshan/smart-api-rate-limiter.git
cd smart-api-rate-limiter
```

Install dependencies:

```bash
npm install
```

Configure environment variables by copying `.env.example` to `.env`.

## Running with Docker

Start the application and Redis:

```bash
docker compose up --build
```

The API will be available at:

```text
http://localhost:3000
```

## Running Locally

Start Redis separately, then run:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API information |
| GET | `/api/health` | Health check |
| GET | `/api/test` | General rate-limited endpoint |
| GET | `/api/premium` | Premium rate-limited endpoint |
| GET | `/api/strict` | Strict rate-limited endpoint |
| GET | `/api/analytics/summary` | Tracked client count |
| GET | `/api/analytics/client/:ip` | Client request count |

## Rate Limiting Configuration

| Endpoint | Request limit | Time window |
|---|---:|---|
| `/api/test` | 10 requests | 1 minute |
| `/api/premium` | 100 requests | 1 minute |
| `/api/strict` | 5 requests | 1 minute |

## Response Headers

The API provides rate-limit information through response headers:

- `RateLimit-Limit`: Maximum allowed requests.
- `RateLimit-Remaining`: Remaining requests.
- `RateLimit-Reset`: Seconds until the current window expires.
- `Retry-After`: Seconds to wait after exceeding the limit.

## Example Rate Limit Response

```json
{
  "status": "error",
  "message": "Too many requests. Please try again later.",
  "limit": 10,
  "remaining": 0,
  "retryAfter": 30
}
```

## Testing

Run automated tests:

```bash
npm test
```

## Development Roadmap

- [x] Express server setup.
- [x] Redis connection.
- [x] Redis-based request tracking.
- [x] IP-based rate limiting.
- [x] Configurable rate limits.
- [x] Rate-limit response headers.
- [x] Basic analytics endpoints.
- [x] Automated middleware and service tests.
- [x] Docker configuration.
- [ ] Authentication integration.
- [ ] Advanced analytics dashboard.
- [ ] Distributed load testing.
- [ ] Performance benchmarking.

## Author

**Minidu Oshan**

GitHub: [@MiniduOshan](https://github.com/MiniduOshan)