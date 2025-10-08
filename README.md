# Incident Management System - Backend

This repository contains the backend for a simple Incident Management API built with **Node.js**, **Express**, and **MongoDB**.

---

## Table of Contents

- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Usage](#usage)
- [API Reference](#api-reference)
- [Models](#models)
- [Security Notes](#security-notes)
- [Postman Collection](#postman-collection)
- [Contributing](#contributing)
- [License](#license)

---

## Features

- User registration and login with JWT authentication
- Password reset with secure token (expires in 1 hour)
- Create, list, retrieve, and update incidents (linked to reporting user)
- Protected routes secured via JWT Bearer token
- Modular code structure: routes, controllers, models, middleware

---

## Requirements

- [Node.js](https://nodejs.org/) >= 14.x
- [MongoDB](https://www.mongodb.com/) instance (local or cloud)
- npm (bundled with Node.js)

**Major dependencies:**
- `axios`
- `bcrypt`
- `cookie-parser`
- `cors`
- `dotenv`
- `express`
- `express-validator`
- `jsonwebtoken`
- `mongoose`

---

## Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/Jatinkushwaha6260/Incident_Management_System.git
   cd Incident_Management_System/Backend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   Copy `.env.example` to `.env` and fill in the required values.

---

## Environment Variables

Create a `.env` file in the `Backend` directory with the following variables:

```env
MONGODB_URL_LOCAL=mongodb://localhost:27017/incidentdb      # MongoDB connection string
JWT_SECRET=your_production_secret                           # JWT secret key (keep secure!)
JWT_EXPIRES_IN=7d                                           # (optional) Token expiry, default 7 days
PORT=5000                                                   # (optional) Server port, default 5000
```

**Note:** Never commit your `.env` file or secrets to version control.

---

## Usage

1. **Start the server:**

   ```bash
   npm start
   ```

   The server will run on the specified port (default: `5000`). On successful startup, you should see:

   ```
   Server running on port <port>
   ```

2. **API requests:**

   Use tools like [Postman](https://www.postman.com/) or `curl` to interact with the API. See [API Reference](#api-reference) for endpoint details.

---

## API Reference

### Authentication

#### Register

- `POST /auth/register`
- Body:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "password": "yourPassword",
    "address": {
      "line": "123 Main St",
      "pincode": "123456",
      "city": "CityName",
      "country": "CountryName"
    }
  }
  ```
- Response: Created user and JWT token (set in cookie)

#### Login

- `POST /auth/login`
- Body:
  ```json
  {
    "email": "john@example.com",
    "password": "yourPassword"
  }
  ```
- Response: User and JWT token (set in cookie)

#### Forgot Password

- `POST /auth/forgot-password`
- Body: `{ "email": "john@example.com" }`
- Response: `{ message, resetToken }`  
  *(In production, the token should be sent via email.)*

#### Reset Password

- `POST /auth/reset-password`
- Body: `{ "token": "<resetToken>", "newPassword": "newSecret" }`

---

### Incident Management (Protected: Requires `Authorization: Bearer <token>` header)

#### Create Incident

- `POST /incident/`
- Body:
  ```json
  {
    "details": "Description of the incident",
    "priority": "High" // Optional: 'High' | 'Medium' | 'Low' (default: 'Low')
  }
  ```
- Response: Created incident

#### List Incidents

- `GET /incident/`
- Response: List of incidents reported by the user

#### Get Single Incident

- `GET /incident/:id`

#### Update Incident

- `PUT /incident/:id`
- Body:
  ```json
  {
    "details": "Updated details",
    "priority": "Medium",
    "status": "Open"
  }
  ```
- **Note:** If `status` is `'Closed'`, editing is restricted.

---

## Models

### User

- `name`, `email` (unique), `phone`, `password`
- `address`: `{ line, pincode, city, country }`
- `resetPasswordToken`, `resetPasswordExpires`

### Incident

- `incidentId` (unique string)
- `reporter` (User reference)
- `reporterName`
- `details`
- `reportedAt`
- `priority`
- `status`

---

## Security Notes

- **Production JWT Secret:** Use a strong, unique secret. Never expose in code or version control.
- **Password Reset Token:** In production, always send reset tokens via secure email; do not return them in API responses.
- **HTTPS:** Always deploy behind HTTPS for secure token transmission.
- **Environment Variables:** Use `.env` files and restrict access.
- **CORS:** Configure allowed origins for production.

---

## Postman Collection

A Postman collection is included as `postman_collection.json` in the `Backend` folder.

### Import Instructions

1. Open Postman → Import → Select `Backend/postman_collection.json`
2. Log in with `POST /auth/login` to obtain a token.
3. Set the `token` variable in the collection/environment, or add `Authorization: Bearer <token>` to each request.

**Optional:** An environment file with `baseUrl` and `token` variables can be provided upon request.

---

## Contributing

Contributions are welcome! Please open issues or submit PRs for improvements.

---

## License

This project is licensed under the MIT License.

---

