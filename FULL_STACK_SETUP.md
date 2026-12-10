# Full-stack local setup (Windows + XAMPP)

The existing React/Vite website remains the frontend. The Flask API and MySQL database provide customer accounts, favourites, bookings and admin data.

## 1. Create the database
1. Start MySQL in XAMPP.
2. Open phpMyAdmin at `http://localhost/phpmyadmin`.
3. Create `smart_travel_db` with collation `utf8mb4_unicode_ci`.

## 2. Start Flask
Open a terminal in `backend`:

```powershell
py -m venv .venv
.venv\\Scripts\\activate
pip install -r requirements.txt
copy .env.example .env
```

Edit `.env`; set strong random `SECRET_KEY` and `JWT_SECRET_KEY` values. Change the database URL if your XAMPP MySQL root account has a password. Then run:

```powershell
flask --app app init-db
flask --app app seed-demo
flask --app app create-admin
flask --app app run --debug --port 5000
```

The admin command securely prompts for administrator details. There is no public admin registration. Health check: `http://127.0.0.1:5000/api/health`.

## 3. Start React
Open a second terminal in the repository root:

```powershell
npm install
copy .env.example .env
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## 4. Test
- Register a customer from Login → Create an account.
- Login, browse destinations, save favourites and submit a booking.
- Open My Bookings to see the booking ID and status.
- Open `/admin-login` and use the administrator created with the CLI.
- Admin pages show live database totals, manage destinations and packages, add categories, view users and update booking statuses.

## Notes
- The demo seeder adds Goa, Manali, Jaipur and three packages only if those tables are empty.
- Booking totals are calculated by the API using database prices; the browser estimate is informational.
- Public registration always creates a customer; protected backend endpoints verify admin role.
- This initial frontend stores its API access token in browser localStorage. For production, use secure HttpOnly cookies with CSRF protection, HTTPS, strong secrets, backups and rate limiting.
- Online payments, offers, password reset, email notifications and customer profile editing are not included yet.
