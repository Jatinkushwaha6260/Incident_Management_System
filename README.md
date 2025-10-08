## Incident Management System - Backend

Ye repository Backend part hai — ek simple Incident Management API jo Node.js, Express aur MongoDB use karta hai.

Yeh README code ke hisaab se banaya gaya hai (routes, controllers, models aur middleware dekhe gaye).

### Features (sankshipt)
- User registration / login with JWT
- Password reset token (1 hour) — assignment ke liye token response me return hota hai
- Create / list / get / update incidents (har incident reporter ke saath link hota hai)
- Protected routes JWT Bearer token se secure kiye gaye

---

### Zaroori environment variables (.env)

Create karein `Backend/.env` ya workspace root `.env` me in values ko set karein:

- MONGODB_URL_LOCAL - MongoDB connection string (required)
- JWT_SECRET - JWT sign/verify ke liye secret (required)
- JWT_EXPIRES_IN - (optional) token expiry, default `7d`
- PORT - (optional) server port, default `5000`

Example:

MONGODB_URL_LOCAL=mongodb://localhost:27017/incidentdb
JWT_SECRET=your_secret_here
JWT_EXPIRES_IN=7d
PORT=5000

---

### Install & Run (PowerShell)

1) Dependencies install karein:

```powershell
cd "c:\Users\hp\OneDrive\Desktop\Incident Management System\Backend"
npm install
```

2) Server start karein:

```powershell
npm start
```

Server default port par chalega (console me `Server running on port <port>` dikhai dega).

---

### Dependencies (project se liya gaya)

Axios, bcrypt, cookie-parser, cors, dotenv, express (v5), express-validator, jsonwebtoken, mongoose

---

### API Endpoints (summary)

Base URLs:
- Auth routes: `POST /auth/*`
- Incident routes: `/incident/*` (protected)

Note: Protected routes require Authorization header:

Authorization: Bearer <token>

Controllers bhi cookie `token` set karte hain but middleware expects Bearer token in header.

1) Register
- POST /auth/register
- Body (JSON): { name, email, phone, password, address? }
- address optional object: { line, pincode, city?, country? }
- Response: created `user` and `token` (cookie bhi set hota hai)

2) Login
- POST /auth/login
- Body: { email, password }
- Response: `user` and `token` (cookie set)

3) Forgot password (generate token)
- POST /auth/forgot-password
- Body: { email }
- Response: { message, resetToken } (assignment ke liye token response me diya jata hai — production me email bhejna chahiye)

4) Reset password
- POST /auth/reset-password
- Body: { token, newPassword }

5) Create incident (protected)
- POST /incident/
- Headers: Authorization: Bearer <token>
- Body: { details, priority? } // priority: 'High' | 'Medium' | 'Low' (default: Low)
- Response: created incident

6) List incidents for logged-in user (protected)
- GET /incident/

7) Get single incident (protected)
- GET /incident/:id

8) Update incident (protected)
- PUT /incident/:id
- Body: { details?, priority?, status? }
- Note: If incident.status === 'Closed' backend editing allow nahi karta

---

### Models (short)

- User
  - name, email (unique), phone, password, address (line, pincode, city, country)
  - resetPasswordToken, resetPasswordExpires

- Incident
  - incidentId (unique string), reporter (User ref), reporterName, details, reportedAt, priority, status

---

### Notes / Implementation details
- DB connect code uses `process.env.MONGODB_URL_LOCAL` (config/db.js)
- JWT generation uses payload { userId } and `process.env.JWT_SECRET` (utils/token.js)
- Auth middleware expects `Authorization: Bearer <token>` and attaches `req.user` (without password)
- Pincode lookup: register tries to auto-fill city/country when address.pincode provided (utils/pincodeLookUp.js)
- Reset token generation returns the token in response (for assignment/testing); in production send email.

---

### Quick curl examples

Register (example):

```powershell
curl -X POST http://localhost:5000/auth/register -H "Content-Type: application/json" -d '{"name":"Test User","email":"test@example.com","phone":"9999999999","password":"secret123"}'
```

Login (example):

```powershell
curl -X POST http://localhost:5000/auth/login -H "Content-Type: application/json" -d '{"email":"test@example.com","password":"secret123"}'
```

Create incident (example):

```powershell
curl -X POST http://localhost:5000/incident/ -H "Content-Type: application/json" -H "Authorization: Bearer <token>" -d '{"details":"Something broke","priority":"High"}'
```

---

Postman collection
-----------------

Ek Postman collection `postman_collection.json` is folder me add ki gayi hai. Isko import karke aap requests ko seedha run kar sakte hain.

Import karne ka tarika (Postman):
1. Postman kholen → Import → File choose karein → `Backend/postman_collection.json` select karein.
2. Collection import hone ke baad, pehle `POST /auth/login` se login karein. Response me `token` milega.
3. Collection variables me `token` value paste karein (ya har request header me `Authorization: Bearer <token>` set karein).

Collection me included requests:
- POST /auth/register
- POST /auth/login
- POST /auth/forgot-password
- POST /auth/reset-password
- POST /incident/
- GET /incident/
- GET /incident/:id
- PUT /incident/:id

Agar chahiye toh main Postman environment file bhi bana ke add kar doon jisme `baseUrl` aur `token` variables included hon.

---

Agar aap chahen toh main is README ko aur detail me badha sakta hoon (examples with PowerShell Invoke-RestMethod, ya frontend instructions). Bataiye kya add karna hai.
