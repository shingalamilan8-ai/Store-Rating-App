# 🏬 Store Rating App

A full-stack web application where users submit ratings for stores on the platform. Three roles — **System Administrator**, **Normal User**, and **Store Owner** — each have their own functionality, protected by role-based access control.

## 🛠 Tech Stack

| Layer | Tech |
|---|---|
| **Backend** | Express.js (ES Modules) |
| **Database** | MySQL 8+ |
| **Frontend** | React 18 (Vite) |
| **Auth** | JWT + bcrypt |
| **Styling** | Custom CSS (no framework — design tokens in `theme.css`) |

## ✨ Features

### System Administrator
- Dashboard with total counts (users, stores, ratings)
- Add users of any role (Admin / User / Store Owner)
- Add stores (requires assigning an existing Store Owner)
- View & filter users (by name, email, address, role)
- View & filter stores (by name, email, address)
- View user details; for Store Owners, see all their owned stores with individual ratings
- Change password, logout

### Normal User
- Sign up, log in
- Browse all stores with overall rating + own submitted rating
- Search stores by name and address
- Submit or modify a rating (1–5) per store
- Change password, logout

### Store Owner
- Log in
- View all stores owned (with individual ratings)
- Change password, logout

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MySQL 8+
- npm

### 1. Clone and install

```bash
git clone <repo-url>
cd Store-Rating-App
npm install              # installs concurrently at root
npm run install:all      # installs backend + frontend deps
```

### 2. Set up the database

Open MySQL and run:

```sql
CREATE DATABASE store_rating_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'store_app'@'localhost' IDENTIFIED BY 'StoreApp@123';
GRANT ALL PRIVILEGES ON store_rating_db.* TO 'store_app'@'localhost';
FLUSH PRIVILEGES;
```

Then run the schema in `database/schema.sql` (or your preferred client).

### 3. Configure env

**Backend:** copy `backend/.env.example` → `backend/.env` and fill values.

**Frontend:** copy `frontend/.env.example` → `frontend/.env` (defaults are fine).

### 4. Seed sample data (optional but recommended)

```bash
npm run seed
```

Creates:
- **Admin**: `admin@store.com` / `Admin@123`
- **Owner**: `bob@store.com` / `Bob@12345` (owns "Pizza Palace")
- Register a Normal User via the signup page.

### 5. Run everything

```bash
npm run dev
```

Starts both servers:
- Backend → http://localhost:5000
- Frontend → http://localhost:5173

## 📁 Project Structure

```
Store-Rating-App/
├── backend/
│   ├── src/
│   │   ├── config/db.js             MySQL pool
│   │   ├── utils/token.js           JWT helpers
│   │   ├── middleware/
│   │   │   ├── auth.js              authenticate + authorize(...roles)
│   │   │   ├── errorHandler.js      asyncHandler + error middleware
│   │   │   └── validate.js          express-validator handler
│   │   ├── validators/              Request body rules
│   │   ├── controllers/             Business logic per role
│   │   ├── routes/                  Route wiring
│   │   └── server.js                Entry point
│   ├── scripts/seed.js              Seeder
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/client.js            Axios + JWT interceptor
│   │   ├── context/
│   │   │   ├── AuthContext.jsx      Global user/token state
│   │   │   └── ToastContext.jsx     Global toast notifications
│   │   ├── hooks/useFlash.js        One-time flash messages
│   │   ├── components/              Reusable UI (Button, Card, Input, SearchableSelect, etc.)
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── ChangePassword.jsx
│   │   │   ├── admin/               Dashboard, Users, Stores, UserDetail
│   │   │   ├── user/Stores.jsx
│   │   │   └── owner/MyStore.jsx
│   │   ├── styles/theme.css         Design tokens + component styles
│   │   ├── App.jsx                  Router
│   │   └── main.jsx
│   └── package.json
│
├── database/schema.sql              Table definitions
└── README.md
```

## 🔌 API Endpoints

### Auth (public + any role)
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register Normal User |
| POST | `/api/auth/login` | Log in (all roles) |
| PUT | `/api/auth/password` | Update password (requires auth) |

### Admin (ADMIN role only)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/dashboard` | Counts (users, stores, ratings) |
| POST | `/api/admin/users` | Create user (any role) |
| POST | `/api/admin/stores` | Create store (owner required) |
| GET | `/api/admin/stores` | List stores with avg rating + filters |
| GET | `/api/admin/users` | List users + filters |
| GET | `/api/admin/users/:id` | User detail (owner detail includes their stores) |

### User (USER role only)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/user/stores` | List all stores (with overall + own rating) + filters |
| POST | `/api/user/ratings/:storeId` | Submit OR update rating (1–5) |

### Owner (OWNER role only)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/owner/me` | All stores owned by this owner |

## 🔒 Auth

- JWT stored in `localStorage`
- Token attached to every request via axios interceptor
- 401 responses auto-clear session and redirect to `/login`
- Role guard via `ProtectedRoute` component; unauthorized routes show 403

## 🎨 Design

Design tokens live in `frontend/src/styles/theme.css`:
- Primary: indigo `#4F46E5`
- Neutral greys, white cards, 8px radii, subtle shadows
- Fully responsive (mobile → tablet → desktop)

## 📝 Design Decisions

- **Owner ↔ Store**: 1 owner → many stores. Ratings are per store.
- **Store ownership required**: A store must have an owner (enforced server-side + UI).
- **Ratings unique per (store, user)**: DB `UNIQUE` constraint enforces "submit or modify" logic — the same POST inserts or updates.
- **Password rules**: 8–16 chars, 1 uppercase, 1 special (enforced server + client).
- **Single login page** for all roles; redirect target determined by `role`.
- **JWT (stateless)**: logout clears local storage; no server-side session to maintain.

## 📄 License

For the FullStack Coding Challenge — internal use.