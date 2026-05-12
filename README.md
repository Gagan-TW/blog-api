# Blog API

A professional Express.js REST API for managing blog posts, built with clean architecture, request logging, centralized error handling, and Swagger API documentation.

## 🚀 Project Overview

This API provides a simple blog post management backend with support for:
- Creating blog posts
- Retrieving all posts
- Retrieving a specific post by ID
- Updating posts
- Deleting posts

The application is designed for maintainability and recruiter-friendly review, with a modular folder structure and production-ready logging.

## 🔧 Key Features

- `Express` for high-performance HTTP routing
- `dotenv` for environment-driven configuration
- `Morgan` and `Winston` for request and application logging
- `Swagger UI` for interactive API documentation
- Centralized error handling middleware
- Clean separation of concerns across `controllers`, `services`, `routes`, and `middleware`

## 📁 Project Structure

- `app.js` - main application entry point
- `config/` - configuration loader
- `controllers/` - request handlers
- `services/` - business logic layer
- `routes/` - route definitions
- `middleware/` - logging and error middleware
- `models/` - data model definitions
- `docs/openapi.yaml` - OpenAPI documentation

## 🛠️ Installation

```bash
npm install
```

## ▶️ Run the App

```bash
npm start
```

By default, the app uses the configured port from `config/index.js` and starts the server at `http://localhost:<port>`.

## 📚 API Documentation

Swagger docs are available at:

```text
http://localhost:<port>/api-docs
```

## 🧩 Main Endpoints

- `GET /posts` - Get all posts
- `POST /posts` - Create a new post
- `GET /posts/{id}` - Get a single post by ID
- `PUT /posts/{id}` - Update a post by ID
- `DELETE /posts/{id}` - Delete a post by ID

## ✅ Why This Project Stands Out

- Clear architecture suitable for scaling into a larger microservice or API platform
- Strong emphasis on developer experience with self-hosted API docs
- Modular structure that makes onboarding and extension straightforward
- Practical use of widely adopted Node.js/Express best practices

## 📌 Notes

- Add a `.env` file to configure `PORT` if needed
- The current version is `1.0.0` and ready for extension with persistence or auth layers

---

