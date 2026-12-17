# Smart API Rate Limiter

A configurable API rate-limiting service built with Node.js and Express.js. The project aims to control API request traffic, prevent excessive requests, and improve backend reliability using Redis-based request tracking.

## Features

- REST API using Express.js.
- IP-based request tracking.
- Configurable request limits.
- Redis-based rate limiting (planned).
- Custom rate-limit response headers.
- API usage analytics (planned).
- Docker deployment support (planned).
- Automated testing with Jest (planned).

## Tech Stack

- Node.js
- Express.js
- Redis
- JavaScript
- Jest
- Docker

## Project Structure

```text
smart-api-rate-limiter/
├── src/
│   ├── config/
│   ├── middleware/
│   ├── services/
│   ├── routes/
│   └── server.js
├── tests/
├── docker/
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

Start the development server:

```bash
npm run dev
```

The server runs at:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API information |
| GET | `/api/health` | Server health status |
| GET | `/api/test` | Test API endpoint |

## Example Response

```json
{
  "status": "success",
  "message": "Smart API Rate Limiter is running"
}
```

## Development Roadmap

- [x] Initialize Node.js and Express project.
- [ ] Configure Redis connection.
- [ ] Implement IP-based rate limiting.
- [ ] Add configurable request limits.
- [ ] Implement rate-limit response headers.
- [ ] Add automated tests.
- [ ] Add Docker support.
- [ ] Implement API usage analytics.

## Author

**Minidu Oshan**

GitHub: [@MiniduOshan](https://github.com/MiniduOshan)