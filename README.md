# Personal Finance Tracker API

A REST API built with Node.js, Express, MongoDB, JWT, Cloudinary and Swagger.

## Setup

1. Install Node.js (LTS) and MongoDB, or create a MongoDB Atlas database.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env` and fill in your values.
4. Start development server:

   ```bash
   npm run dev
   ```

5. Open Swagger at `http://localhost:5000/docs`.

## API base path

All API endpoints use `/api`.

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`
- `POST /api/transactions`
- `GET /api/transactions`
- `GET /api/transactions/monthly-summary?year=2025&month=5`
- `PUT /api/transactions/:id`
- `DELETE /api/transactions/:id`
- `GET /api/categories`
- `POST /api/upload/profile-picture`
- `GET /api/admin/overview`

## Authentication

Register or login to receive a JWT. In Swagger, click **Authorize** and enter the token. The HTTP bearer scheme expects the token itself; do not add `Bearer ` in the Swagger dialog.

## Transaction format

Amounts are positive numbers. `type` determines whether the amount is income or expense:

```json
{
  "title": "Groceries",
  "amount": 50,
  "type": "expense",
  "category": "Food",
  "date": "2025-05-27"
}
```

## Make a user an admin

Public registration always creates a `user` role. To grant admin access, update the user's `role` to `admin` directly in a trusted MongoDB admin environment. Never expose a public role-update endpoint.

## Render deployment

- Build command: `npm install`
- Start command: `npm start`
- Add all required `.env` variables in Render Dashboard.
- Set `API_BASE_URL` to the deployed Render URL, for example `https://your-api.onrender.com`.
- Use a MongoDB Atlas connection string for `MONGODB_URI`.
- Set Cloudinary credentials for profile picture uploads.
