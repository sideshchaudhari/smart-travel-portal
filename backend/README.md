# Smart Travel Portal API

Flask REST API for the existing React + Vite application. MySQL stores accounts, destinations, packages, favourites and bookings.

## Setup (Windows)

1. Start MySQL in XAMPP.
2. In phpMyAdmin create a database named `smart_travel_db` (collation `utf8mb4_unicode_ci`).
3. Open a terminal in this `backend` folder and run:

```powershell
py -m venv .venv
.venv\\Scripts\\activate
pip install -r requirements.txt
copy .env.example .env
```

4. Edit `.env`. For a default XAMPP MySQL root account without a password, the example database URL works. Change it if your MySQL credentials differ. Set both secret keys to long random values.
5. Create tables and starter categories:

```powershell
flask --app app init-db
flask --app app seed-demo
```

The seeder adds the original Goa, Manali and Jaipur examples plus three starter packages only when those tables are empty. You can later edit or remove them from the admin panel.

6. Create the first administrator (this is a private CLI command, not public registration):

```powershell
flask --app app create-admin
```

7. Start the API:

```powershell
flask --app app run --debug --port 5000
```

Health check: `http://127.0.0.1:5000/api/health`

## Main endpoints

- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/destinations`, `GET /api/destinations/:id`, `GET /api/packages`, `GET /api/categories`
- Authenticated customer: `GET/POST/DELETE /api/favorites`, `POST /api/bookings`, `GET /api/bookings/mine`, `PATCH /api/bookings/:id/cancel`
- Admin-only: `/api/admin/overview`, `/api/admin/users`, `/api/admin/bookings`, booking status update, destination and package CRUD, category creation

Send the login token as `Authorization: Bearer <access_token>`. Public registration always assigns the `customer` role; create administrators only with the CLI command. Configure `FRONTEND_ORIGIN` to the exact frontend origin in production and use HTTPS and strong secrets.

This is the initial API foundation. The next frontend integration step is to replace the current demo LocalStorage admin flow and connect the React customer/admin screens to these endpoints. Review and test locally before production deployment; online payment processing is not included.
