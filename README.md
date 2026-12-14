# 🏬 Store Rating App

A full-stack web application where users rate stores on the platform. Three roles — **System Administrator**, **Normal User**, and **Store Owner** — each see different UI based on their permissions.

Built as a submission for the **FullStack Intern Coding Challenge (V1.1)**.

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Backend** | Express.js (ES Modules) |
| **Database** | MySQL 8+ (mysql2/promise) |
| **Frontend** | React 18 (Vite) |
| **Auth** | JWT + bcryptjs |
| **Validation** | express-validator (backend) + inline (frontend) |
| **HTTP client** | Axios (with JWT interceptor) |
| **Styling** | Custom CSS with design tokens (`theme.css`) — no framework |

---

## ✨ Features

### 🛡 System Administrator
- 📊 **Dashboard** with live counts (total users, stores, ratings)
- 👤 **Add users** of any role (Admin / User / Store Owner)
- 🏪 **Add stores** — owner assignment is required (searchable dropdown)
- 📋 **List users** — filter by name, email, address, role; sortable columns
- 📋 **List stores** — filter by name, email, address; sortable columns
- 🔍 **User detail view** — shows all fields; for **Store Owners**, lists every owned store with individual ratings
- 🔒 Change password, logout

### 👤 Normal User
- 🆕 Sign up, log in
- 🏬 Browse **all stores** as cards (name, address, overall rating, own submitted rating)
- 🔎 Search stores by **name** and **address**
- ⭐ Submit or modify rating (1–5) per store
- 🔒 Change password, logout

### 🏪 Store Owner
- 🔑 Log in
- 🏬 **My Stores** — see all stores owned, each with its own average rating
- 🔒 Change password, logout

### ✅ General
- **Single login system** for all roles — redirects to correct home based on `role`
- **Role-based access control** — unauthorized access shows 403
- **Fully responsive** — mobile (hamburger menu, tables → cards), tablet, desktop
- **Toast notifications** for actions (success / error / network errors)
- **Loading skeletons** + **empty states**
- **Inline validation** + **password visibility toggle**
- **Sortable tables** on admin lists

---

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** (recommended 20 or 22)
- **npm 9+**
- **MySQL 8+** server running locally

### 1. Clone and install

```bash
git clone https://github.com/shingalamilan8-ai/Store-Rating-App.git
cd Store-Rating-App
npm install              # installs root deps (concurrently)
npm run install:all      # installs backend + frontend deps
```

### 2. Set up the database

**Option A — MySQL Workbench (GUI):**
1. Open MySQL Workbench → connect to local server
2. Run `database/schema.sql` (see contents in the file)
3. Run `database/seed_data.sql` to insert sample users/stores/ratings

**Option B — Terminal:**
```bash
# Create DB + user (run in MySQL shell as root)
mysql -u root -p <<'EOF'
CREATE DATABASE IF NOT EXISTS store_rating_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'store_app'@'localhost'
  IDENTIFIED BY 'StoreApp@123';
GRANT ALL PRIVILEGES ON store_rating_db.* TO 'store_app'@'localhost';
FLUSH PRIVILEGES;
EOF

# Load schema
mysql -u store_app -p store_rating_db < database/schema.sql
```

### 3. Configure environment

Copy and edit:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

**`backend/.env`**:
```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=store_app
DB_PASSWORD=StoreApp@123
DB_NAME=store_rating_db
JWT_SECRET=change_this_to_a_long_random_string
JWT_EXPIRES_IN=1d
```

**`frontend/.env`**:
```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Seed sample data

```bash
npm run seed
```

Creates:
- **Admin** — `admin@storerating.com` / `Admin@123`
- **Owner** — `bob@storerating.com` / `Bob@12345`
- **User** — `alice@storerating.com` / `Alice@1234`
- **3 stores** owned by Bob — *Pizza Palace*, *Burger Barn*, *Donut Delight*

### 5. Start the app

```bash
npm run dev
```

Starts **both** servers with one command:

| Server | URL |
|---|---|
| Backend (API) | http://localhost:5000 |
| Frontend | http://localhost:5173 |

Open **http://localhost:5173** and log in with one of the seed accounts.

---

## 🔑 Sample Accounts

| Role | Email | Password |
|---|---|---|
| **System Administrator** | `admin@storerating.com` | `Admin@123` |
| **Store Owner** | `bob@storerating.com` | `Bob@12345` |
| **Normal User** | `alice@storerating.com` | `Alice@1234` |

**Password policy for all accounts:** 8–16 characters, at least 1 uppercase letter, 1 special character (e.g. `!@#$%^&*()`).

---

## 📁 Project Structure

```
Store-Rating-App/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                   MySQL pool + query helper
│   │   ├── utils/
│   │   │   └── token.js                JWT sign / verify
│   │   ├── middleware/
│   │   │   ├── auth.js                 authenticate + authorize(...roles)
│   │   │   ├── errorHandler.js         asyncHandler + notFound + errorHandler
│   │   │   └── validate.js             express-validator results handler
│   │   ├── validators/
│   │   │   ├── authValidators.js       signup / login / update-password rules
│   │   │   ├── adminValidators.js      create user / create store rules
│   │   │   └── ratingValidators.js     rating 1–5 rule
│   │   ├── controllers/
│   │   │   ├── authController.js       signup, login, updatePassword
│   │   │   ├── adminController.js      dashboard, users, stores, detail
│   │   │   ├── userController.js       list stores, submit/modify rating
│   │   │   └── ownerController.js      list stores owned
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── adminRoutes.js
│   │   │   ├── userRoutes.js
│   │   │   └── ownerRoutes.js
│   │   └── server.js                   Entry point (Express + boot check)
│   ├── scripts/
│   │   └── seed.js                     Inserts default users/stores
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── client.js               Axios + JWT interceptor + error helpers
│   │   ├── context/
│   │   │   ├── AuthContext.jsx         Global user/token (persisted to localStorage)
│   │   │   └── ToastContext.jsx        Global toast notifications
│   │   ├── hooks/
│   │   │   └── useFlash.js             One-time flash messages (post-redirect)
│   │   ├── components/
│   │   │   ├── Layout.jsx              Sticky header, role-based nav, hamburger
│   │   │   ├── ProtectedRoute.jsx      Role-based route guard
│   │   │   ├── Button.jsx              Reusable button (variants)
│   │   │   ├── Card.jsx                Surface card wrapper
│   │   │   ├── Input.jsx               Input + label + error + password toggle
│   │   │   ├── Select.jsx              Select + label + error
│   │   │   ├── SearchableSelect.jsx    Type-to-filter dropdown
│   │   │   ├── StarRating.jsx          Read-only star display
│   │   │   ├── Skeleton.jsx            Loading placeholder bars
│   │   │   └── EmptyState.jsx          Friendly "no data" view
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── ChangePassword.jsx
│   │   │   ├── NotFound.jsx
│   │   │   ├── admin/
│   │   │   │   ├── Dashboard.jsx       3 stat cards
│   │   │   │   ├── Users.jsx           list + filters + sort
│   │   │   │   ├── UserDetail.jsx      detail + owned stores for OWNER
│   │   │   │   ├── Stores.jsx          list + filters + sort
│   │   │   │   ├── CreateUserModal.jsx
│   │   │   │   └── CreateStoreModal.jsx  (searchable owner dropdown)
│   │   │   ├── user/
│   │   │   │   └── Stores.jsx          store cards + inline star rating
│   │   │   └── owner/
│   │   │       └── MyStore.jsx         list all owned stores
│   │   ├── styles/
│   │   │   └── theme.css               Design tokens + component styles
│   │   ├── App.jsx                     Router + AuthProvider
│   │   ├── main.jsx                    Root render + ToastProvider
│   │   └── index.css                   Reset + import theme.css
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
├── database/
│   ├── schema.sql                      CREATE TABLE statements
│   └── seed_data.sql                   Sample users / stores / ratings
│
├── .gitignore
├── package.json                        Root runner (concurrently)
└── README.md
```

---

## 🔌 API Reference

### Auth (public + any authenticated user)

| Method | Endpoint | Body | Description |
|---|---|---|---|
| POST | `/api/auth/signup` | `{ name, email, address, password }` | Register a Normal User |
| POST | `/api/auth/login` | `{ email, password }` | Log in (all roles share this endpoint) |
| PUT | `/api/auth/password` | `{ currentPassword, newPassword }` | Update password (needs Bearer token) |

### Admin (requires `ADMIN` role)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/dashboard` | `{ totalUsers, totalStores, totalRatings }` |
| POST | `/api/admin/users` | Create user (`role`: `ADMIN` / `USER` / `OWNER`) |
| POST | `/api/admin/stores` | Create store (`owner_id` is required) |
| GET | `/api/admin/stores?name=&email=&address=` | List stores with average rating |
| GET | `/api/admin/users?name=&email=&address=&role=` | List users with filters |
| GET | `/api/admin/users/:id` | User detail (returns `stores[]` if role=OWNER) |

### User (requires `USER` role)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/user/stores?name=&address=` | List all stores with `overallRating` and `userRating` |
| POST | `/api/user/ratings/:storeId` | Submit **or** update rating (body: `{ rating: 1–5 }`) |

### Owner (requires `OWNER` role)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/owner/me` | Returns `{ stores: [...] }` — all stores owned by this user |

**All endpoints except `signup`/`login` require `Authorization: Bearer <token>`.**

---

## 🔒 Auth & Security

- **JWT** signed with `JWT_SECRET`, expires in `1d`
- Token stored in `localStorage` and attached to every request via axios interceptor
- **401 responses** auto-clear session and redirect to `/login`
- **Role-based routing** enforced client-side via `<ProtectedRoute allowedRoles={[...]}>`
- **Server-side** enforcement via `authenticate` + `authorize(...roles)` middleware
- **Passwords** hashed with `bcryptjs` (10 rounds)
- **Parameterized SQL** everywhere — no string concatenation into queries

---

## 🗃 Database Schema

```sql
-- USERS
CREATE TABLE users (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(60)  NOT NULL,
  email       VARCHAR(255) NOT NULL UNIQUE,
  password    VARCHAR(255) NOT NULL,
  address     VARCHAR(400) NOT NULL,
  role        ENUM('ADMIN','USER','OWNER') NOT NULL DEFAULT 'USER',
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- STORES
CREATE TABLE stores (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(60)  NOT NULL,
  email       VARCHAR(255) NOT NULL UNIQUE,
  address     VARCHAR(400) NOT NULL,
  owner_id    INT NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE RESTRICT
);

-- RATINGS
CREATE TABLE ratings (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  store_id    INT NOT NULL,
  user_id     INT NOT NULL,
  rating      TINYINT NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CHECK (rating BETWEEN 1 AND 5),
  UNIQUE (store_id, user_id),
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id)  REFERENCES users(id)  ON DELETE CASCADE
);
```

### Key design choices

| Rule | Implementation |
|---|---|
| **Rating 1–5** | `CHECK (rating BETWEEN 1 AND 5)` in DB + `isInt({min:1, max:5})` in validator + star widget in UI |
| **One rating per user per store** | `UNIQUE (store_id, user_id)` — enables "submit OR modify" via `ON DUPLICATE KEY UPDATE` |
| **Owner → many stores** | `stores.owner_id` FK — a user with role=OWNER can own many stores |
| **Store must have owner** | `owner_id` is `NOT NULL`, validated to be an existing OWNER |
| **Owner's "rating"** | Not stored; computed per store via `AVG(ratings.rating)`. Owner detail shows **each** store's rating individually |
| **Overall rating** | Not stored; computed via `AVG(ratings.rating)` in queries |

---

## 🎨 Design Tokens

Defined in `frontend/src/styles/theme.css`:

| Token | Value | Purpose |
|---|---|---|
| `--primary` | `#4F46E5` (indigo) | Primary buttons, active nav, focus rings |
| `--primary-hover` | `#4338CA` | Button hover |
| `--primary-light` | `#EEF2FF` | Active nav background |
| `--bg` | `#F9FAFB` | Page background |
| `--surface` | `#FFFFFF` | Cards, tables |
| `--border` | `#E5E7EB` | Card outlines, dividers |
| `--text` | `#111827` | Main text |
| `--text-muted` | `#6B7280` | Labels, secondary text |
| `--success` | `#10B981` | Success toasts, positive states |
| `--warning` | `#F59E0B` | Stars, rating highlights |
| `--danger` | `#EF4444` | Errors, danger actions |

**Fully responsive** — breakpoints at 768px (tablets → cards + hamburger menu), 640px (small phones → touch-friendly).

---

## 🧪 Manual Test Checklist (14 flows)

| # | Flow | Expected |
|---|---|---|
| 1 | Login as admin | Redirects to `/admin/dashboard` |
| 2 | Dashboard | 3 stat cards match DB counts |
| 3 | Add user (admin) | Modal closes, toast, user appears in list |
| 4 | Add store (admin) | Searchable owner dropdown, owner required |
| 5 | User filters | Name / Email / Address / Role all work |
| 6 | Store filters | Name / Email / Address all work |
| 7 | Sort admin tables | Click header → asc/desc toggle |
| 8 | Admin user detail | Owner → shows "Owned stores (N)" card; Non-owner → no such card |
| 9 | Admin change password | Redirects to dashboard + green flash |
| 10 | Normal user signup | Auto-login → `/user/stores` |
| 11 | User search + rating | Overall + own rating shown; click star → toast, updates |
| 12 | Modify rating | Same row updated (UNIQUE constraint), no duplicate |
| 13 | Owner multi-store | `/owner/store` shows all owned stores in card grid |
| 14 | Cross-role redirect | Login `admin` → logout → login `user` → lands on `/user/stores` (not admin) |

**Security tests**: 403 on wrong role, 401 on missing token, redirect on token deletion, network-error toast when backend down.

---

## 🐛 Known Limitations

- **No pagination** — admin tables load all rows (fine for small datasets)
- **No password reset via email** — user must know current password
- **No profile editing** — only password change is supported (per challenge spec)
- **JWT is stateless** — after password change, existing tokens stay valid until expiry (standard JWT behavior)

---

## 📝 License

For internal evaluation as part of the FullStack Intern Coding Challenge. Not for public redistribution.