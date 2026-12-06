# NaukriNest

> A Nest for Every Career

A full-stack job application tracker. Add applications, move them across a Kanban board as they progress, and see your job search at a glance on a dashboard.

**Live demo:** https://naukrinest.onrender.com/
**Demo login:** demo@gmail.com / demo1234

> Hosted on a free plan, so the first load may take up to a minute while the server wakes up.

## Screenshots

**Dashboard**

![Dashboard](screenshots/dashboard.png)

**Kanban board**

![Board](screenshots/board.png)

| Applications | Login |
|---|---|
| ![Applications](screenshots/applications.png) | ![Login](screenshots/login.png) |

**Mobile**

| Dashboard | Board |
|---|---|
| ![Mobile dashboard](screenshots/mobile-dashboard.png) | ![Mobile board](screenshots/mobile-board.png) |

## Features

- **Authentication:** register, login and logout with JWT in HTTP-only cookies and bcrypt password hashing
- **Application tracking:** add, edit and delete applications with company, role, location, status, dates, salary, job link and notes
- **Kanban board:** drag and drop cards between Wishlist, Applied, Interview, Offer and Rejected, with optimistic updates and rollback on failure
- **Dashboard:** status breakdown, weekly activity chart and overdue follow-up alerts, powered by MongoDB aggregation pipelines
- **Search, filter, sort and pagination** on the server, with debounced search
- **Per-user data:** every query is scoped to the logged-in user, so nobody can read or change another user's applications
- **Responsive UI** built with Tailwind CSS

## Tech Stack

- **Frontend:** React (Vite), React Router, Tailwind CSS, Zustand, Axios, Recharts, dnd-kit
- **Backend:** Node.js, Express, JWT, bcrypt
- **Database:** MongoDB Atlas with Mongoose
- **Deployment:** Render (frontend and backend served from a single service)

## API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/auth/me` | Current user |
| GET | `/api/applications` | List with `search`, `status`, `sort`, `page`, `limit` |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |
| GET | `/api/applications/stats` | Dashboard statistics |

All `/api/applications` routes require authentication.

## Run Locally

**1. Clone the repo**
```bash
git clone https://github.com/Khushi-44/naukrinest.git
cd naukrinest
```

**2. Backend**
```bash
cd backend
npm install
```
Create a `.env` file inside `backend`:
```
PORT=5002
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
```
Then run:
```bash
npm run dev
```

**3. Frontend** (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```
naukrinest/
├── backend/
│   └── src/
│       ├── config/        # database and token helpers
│       ├── controllers/   # auth and application logic
│       ├── middleware/    # JWT route protection
│       ├── models/        # User and Application schemas
│       └── routes/
└── frontend/
    └── src/
        ├── components/    # Layout, ApplicationForm, Kanban column and card
        ├── pages/         # Dashboard, Board, Applications, Login, Register
        ├── store/         # Zustand stores (auth, applications, stats)
        └── lib/           # axios setup and constants
```

## What I Learned

- Building secure per-user APIs: scoping every query by the logged-in user and whitelisting updatable fields
- MongoDB aggregation pipelines for grouped statistics
- Drag and drop with dnd-kit, and optimistic UI updates with rollback
- Server-side search, filtering and pagination with escaped regex input
- Deploying a full-stack app as a single service

## Future Improvements

- Find Jobs: search live listings through a jobs API and save them to the tracker
- Email reminders for follow-ups
- CSV export
- Automated API tests