# 🏬 Store Rating App

A full-stack web application that allows users to submit ratings for stores registered on the platform. A single login system serves three roles — **System Administrator**, **Normal User**, and **Store Owner** — with role-based access control across both the API and the UI.

Built for the **FullStack Intern Coding Challenge (V1.1)**.

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Backend** | Express.js (ES Modules) |
| **Database** | MySQL 8+ (`mysql2/promise`) |
| **Frontend** | React 18 (Vite) |
| **Auth** | JWT (`jsonwebtoken`) + bcrypt (`bcryptjs`) |
| **Validation** | `express-validator` (backend) + live inline validation (frontend) |
| **HTTP Client** | Axios (with JWT request interceptor + 401 response interceptor) |
| **Styling** | Custom CSS with design tokens (`theme.css`) — no UI framework |

---

## ✨ Features

### 🛡 System Administrator
- **Dashboard** displaying:
  - Total number of users
  - Total number of stores
  - Total number of submitted ratings
- **Add new users** with Name, Email, Password, Address + Role (`ADMIN` / `USER` / `OWNER`)
- **Add new stores** — store ownership is required; select an existing Store Owner via a **searchable dropdown**
- **View a list of stores** displaying: Name, Email, Address, Rating
- **View a list of users** displaying: Name, Email, Address, Role
- **Filters** on all listings by Name, Email, Address, and Role
- **Sortable columns** on all admin tables
- **View user details** (Name, Email, Address, Role)
  - If the user is a **Store Owner**, their owned stores and each store's individual Rating are displayed
- **Update own password** after logging in
- **Logout**

### 👤 Normal User
- **Sign up** on the platform with Name, Email, Address, Password
- **Log in** through the shared login system
- **View a list of all registered stores** displayed as cards:
  - Store Name
  - Address
  - Overall Rating (average across all users)
  - User's Submitted Rating (if any)
  - Option to submit a rating
  - Option to modify their submitted rating
- **Search stores** by Name and Address
- **Submit ratings (1–5)** for individual stores
- **Modify their submitted rating**
- **Update own password** after logging in
- **Logout**

### 🏪 Store Owner
- **Log in** through the shared login system
- **View all stores owned** in a card grid with each store's individual average rating
- **Update own password** after logging in
- **Logout**

### ✅ Additional
- **Fully responsive** — mobile (hamburger menu, tables → stacked cards), tablet, desktop
- **Toast notifications** for success / error / network failures
- **Loading skeletons** and **friendly empty states**
- **Inline form validation** + **password visibility toggle**
- **Cross-role redirect safety** — after logging in, each role is routed to its own home page
- **Role-based route guards** — unauthorized routes render a 403 access-denied screen

---

## 🚀 Quick Start

### Prerequisites
- **Node.js 18+** (recommended 20 or 22)
- **npm 9+**
- **MySQL 8+** server running locally

### 1. Clone & install

```bash
git clone https://github.com/shingalamilan8-ai/Store-Rating-App.git
cd Store-Rating-App

npm install              # installs root deps (concurrently)
npm run install:all      # installs backend + frontend deps
```

### 2. Set up the database

**Option A — MySQL Workbench (GUI):**
1. Open MySQL Workbench → connect to the local MySQL server
2. Create the database:
   ```sql
   CREATE DATABASE IF NOT EXISTS store_rating_db
     CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
3. Open `database/schema.sql` and execute it inside `store_rating_db`
4. Continue to step 4 (the seed script inserts all sample data)

**Option B — Terminal (as MySQL root):**
```bash
mysql -u root -p <<'EOF'
CREATE DATABASE IF NOT EXISTS store_rating_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'store_app'@'localhost'
  IDENTIFIED BY 'StoreApp@123';
GRANT ALL PRIVILEGES ON store_rating_db.* TO 'store_app'@'localhost';
FLUSH PRIVILEGES;
EOF

mysql -u store_app -p store_rating_db < database/schema.sql
```

### 3. Configure environment variables

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

**`backend/.env`**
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

**`frontend/.env`**
```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Seed sample data

```bash
npm run seed
```

This creates:
- **2** Admin users
- **3** Store Owners (owning 3, 2, and 2 stores respectively)
- **5** Normal Users
- **7** Stores
- **15** Ratings (distributed to produce varied averages per store)

### 5. Run both servers

```bash
npm run dev
```

| Server | URL |
|---|---|
| Backend API | http://localhost:5000 |
| Frontend app | http://localhost:5173 |

Open **http://localhost:5173** and log in with any of the sample accounts below.

---

## 🔑 Sample Accounts

> Password policy for all accounts: **8–16 characters**, at least **1 uppercase letter**, **1 special character**.

### System Administrators
| Email | Password |
|---|---|
| `admin@storerating.com` | `Admin@123` |
| `sarah@storerating.com` | `Sarah@1234` |

### Store Owners
| Name | Email | Password | Stores owned |
|---|---|---|---|
| Bob Owner | `bob@storerating.com` | `Bob@12345` | 3 (Pizza Palace, Burger Barn, Donut Delight) |
| Carol Owner | `carol@storerating.com` | `Carol@1234` | 2 (Sushi Spot, Coffee Corner) |
| Derek Owner | `derek@storerating.com` | `Derek@1234` | 2 (Taco Town, Noodle House) |

### Normal Users
| Name | Email | Password |
|---|---|---|
| Alice User | `alice@storerating.com` | `Alice@1234` |
| Eve User | `eve@storerating.com` | `Eve@12345` |
| Frank User | `frank@storerating.com` | `Frank@1234` |
| Grace User | `grace@storerating.com` | `Grace@1234` |
| Henry User | `henry@storerating.com` | `Henry@1234` |

### Seeded Stores & Ratings

| Store | Owner | Average Rating | Individual Ratings |
|---|---|---|---|
| Pizza Palace | Bob | 4.7 | Alice 5, Eve 4, Henry 5 |
| Burger Barn | Bob | 4.5 | Alice 4, Frank 5 |
| Donut Delight | Bob | 2.5 | Alice 3, Grace 2 |
| Sushi Spot | Carol | 4.5 | Eve 5, Henry 4 |
| Coffee Corner | Carol | 3.5 | Frank 4, Henry 3 |
| Taco Town | Derek | 4.5 | Grace 4, Henry 5 |
| Noodle House | Derek | 3.5 | Grace 3, Henry 4 |

---

## 📁 Project Structure

```
Store-Rating-App/
├── backend/
│   ├── src/
│   │   ├── config/db.js                MySQL connection pool + query helper
│   │   ├── utils/token.js              JWT sign / verify helpers
│   │   ├── middleware/
│   │   │   ├── auth.js                 authenticate + authorize(...roles)
│   │   │   ├── errorHandler.js         notFound + errorHandler + asyncHandler
│   │   │   └── validate.js             express-validator result handler
│   │   ├── validators/
│   │   │   ├── authValidators.js       signup / login / update-password rules
│   │   │   ├── adminValidators.js      create user / create store rules
│   │   │   └── ratingValidators.js     rating 1–5 rule
│   │   ├── controllers/
│   │   │   ├── authController.js       signup, login, updatePassword
│   │   │   ├── adminController.js      dashboard, users, stores, user detail
│   │   │   ├── userController.js       list stores, submit/modify rating
│   │   │   └── ownerController.js      list owned stores
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── adminRoutes.js
│   │   │   ├── userRoutes.js
│   │   │   └── ownerRoutes.js
│   │   └── server.js                   Express app + boot checks
│   ├── scripts/seed.js                 Idempotent seed script
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/client.js               Axios + JWT interceptor + error helper
│   │   ├── context/
│   │   │   ├── AuthContext.jsx         Global user/token state (localStorage)
│   │   │   └── ToastContext.jsx        Global toast notifications
│   │   ├── hooks/useFlash.js           One-time flash messages post-redirect
│   │   ├── components/
│   │   │   ├── Layout.jsx              Header, role-based nav, hamburger
│   │   │   ├── ProtectedRoute.jsx      Role-based route guard
│   │   │   ├── Button.jsx              Reusable button (4 variants)
│   │   │   ├── Card.jsx                Surface wrapper
│   │   │   ├── Input.jsx               Input + label + error + password toggle
│   │   │   ├── Select.jsx              Select + label + error
│   │   │   ├── SearchableSelect.jsx    Type-to-filter dropdown
│   │   │   ├── StarRating.jsx          Read-only star display
│   │   │   ├── Skeleton.jsx            Shimmer loading placeholder
│   │   │   └── EmptyState.jsx          Friendly empty state
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── ChangePassword.jsx
│   │   │   ├── NotFound.jsx
│   │   │   ├── admin/
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── Users.jsx
│   │   │   │   ├── UserDetail.jsx
│   │   │   │   ├── Stores.jsx
│   │   │   │   ├── CreateUserModal.jsx
│   │   │   │   └── CreateStoreModal.jsx
│   │   │   ├── user/Stores.jsx
│   │   │   └── owner/MyStore.jsx
│   │   ├── styles/theme.css            Design tokens + component styles
│   │   ├── App.jsx                     Router + AuthProvider
│   │   ├── main.jsx                    Root render + ToastProvider
│   │   └── index.css                   Reset + theme import
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
├── database/
│   ├── schema.sql                      CREATE TABLE statements
│   └── seed_data.sql                   Reference notes for seed data
│
├── .gitignore
├── package.json                        Root runner (concurrently)
└── README.md
```

---

## 🔌 API Reference

All endpoints except `signup` and `login` require an `Authorization: Bearer <token>` header.

### Auth
| Method | Endpoint | Body | Description |
|---|---|---|---|
| `POST` | `/api/auth/signup` | `{ name, email, address, password }` | Register a Normal User |
| `POST` | `/api/auth/login` | `{ email, password }` | Log in (all roles) |
| `PUT` | `/api/auth/password` | `{ currentPassword, newPassword }` | Update password (any logged-in role) |

### Admin (`ADMIN` role)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/admin/dashboard` | `{ totalUsers, totalStores, totalRatings }` |
| `POST` | `/api/admin/users` | Create user (`role`: `ADMIN` / `USER` / `OWNER`) |
| `POST` | `/api/admin/stores` | Create store (`owner_id` required) |
| `GET` | `/api/admin/stores?name=&email=&address=` | List stores with average rating |
| `GET` | `/api/admin/users?name=&email=&address=&role=` | List users with filters |
| `GET` | `/api/admin/users/:id` | User detail (includes `stores[]` array if role is `OWNER`) |

### Normal User (`USER` role)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/user/stores?name=&address=` | List all stores with `overallRating` and `userRating` |
| `POST` | `/api/user/ratings/:storeId` | Submit or update a rating (body: `{ rating: 1–5 }`) |

### Store Owner (`OWNER` role)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/owner/me` | `{ stores: [...] }` — all stores owned by this user |

---

## 🗃 Database Schema

See `database/schema.sql` for the full definition. Summary:

### `users`
| Column | Type | Notes |
|---|---|---|
| `id` | `INT PK AI` | |
| `name` | `VARCHAR(60)` | |
| `email` | `VARCHAR(255) UNIQUE` | |
| `password` | `VARCHAR(255)` | bcrypt hash |
| `address` | `VARCHAR(400)` | |
| `role` | `ENUM('ADMIN','USER','OWNER')` | default `USER` |
| `created_at` | `TIMESTAMP` | |

### `stores`
| Column | Type | Notes |
|---|---|---|
| `id` | `INT PK AI` | |
| `name` | `VARCHAR(60)` | |
| `email` | `VARCHAR(255) UNIQUE` | |
| `address` | `VARCHAR(400)` | |
| `owner_id` | `INT NOT NULL FK → users.id` | Store must have an owner |
| `created_at` | `TIMESTAMP` | |

### `ratings`
| Column | Type | Notes |
|---|---|---|
| `id` | `INT PK AI` | |
| `store_id` | `INT FK → stores.id` | ON DELETE CASCADE |
| `user_id` | `INT FK → users.id` | ON DELETE CASCADE |
| `rating` | `TINYINT` | `CHECK (rating BETWEEN 1 AND 5)` |
| `created_at` | `TIMESTAMP` | |
| `updated_at` | `TIMESTAMP` | auto-updated |
| **UNIQUE** | `(store_id, user_id)` | One rating per user per store |

### Design Decisions
- **One owner → many stores.** `stores.owner_id` links a Store Owner to their stores. Ratings are per-store (each store computes its own average).
- **Store ownership required.** `owner_id` is `NOT NULL` and server-side validated to reference an existing `OWNER` user.
- **Rating 1–5 enforced at three layers:** DB `CHECK`, backend validator (`isInt({min:1,max:5})`), and UI star widget.
- **Submit or modify in one endpoint.** The `UNIQUE (store_id, user_id)` constraint + `INSERT ... ON DUPLICATE KEY UPDATE` means a single `POST /api/user/ratings/:storeId` handles both.
- **Overall ratings computed, not stored.** `AVG(ratings.rating)` is calculated per query so the DB never drifts out of sync.
- **JWT stateless auth.** Tokens are valid until expiry (`1d`); logout clears `localStorage`. This is standard for SPAs.

---

## 🔒 Auth & Security

- **JWT** signed with `JWT_SECRET` (env variable)
- Tokens stored in `localStorage`; attached to every request by an Axios request interceptor
- **401 responses** auto-clear session and redirect to `/login`
- **Role-based routing** enforced client-side via `<ProtectedRoute allowedRoles={[...]} />` → 403 page for wrong role
- **Server-side** enforcement via `authenticate` + `authorize(...roles)` middleware on every protected route
- **Passwords** hashed with `bcryptjs` (10 rounds)
- **Parameterized SQL** throughout (`pool.execute(sql, params)`) — SQL injection safe

---

## 🎨 Design System

Tokens live in `frontend/src/styles/theme.css`:

| Token | Value | Usage |
|---|---|---|
| `--primary` | `#4F46E5` (indigo) | Primary buttons, active nav, focus ring |
| `--primary-hover` | `#4338CA` | Button hover |
| `--primary-light` | `#EEF2FF` | Active nav background |
| `--bg` | `#F9FAFB` | Page background |
| `--surface` | `#FFFFFF` | Cards, tables, modals |
| `--border` | `#E5E7EB` | Borders, dividers |
| `--text` | `#111827` | Main text |
| `--text-muted` | `#6B7280` | Labels, secondary text |
| `--success` | `#10B981` | Success toasts |
| `--warning` | `#F59E0B` | Stars, rating highlights |
| `--danger` | `#EF4444` | Errors, danger actions |

**Responsive breakpoints:**
- `≤ 768px` — tables convert to stacked cards, header collapses to hamburger menu, page padding tightens
- `≤ 640px` — touch-friendly 40px minimum button targets

---

## 📝 Available Scripts

| Command | Location | What it does |
|---|---|---|
| `npm install` | root | Install `concurrently` |
| `npm run install:all` | root | Install backend + frontend dependencies |
| `npm run dev` | root | Start backend and frontend together |
| `npm run seed` | root | Seed sample data into MySQL |
| `npm run dev` | backend | Start backend via nodemon |
| `npm run start` | backend | Start backend (production mode) |
| `npm run seed` | backend | Same as root seed |
| `npm run dev` | frontend | Start Vite dev server |
| `npm run build` | frontend | Production build |
| `npm run preview` | frontend | Preview production build |

---

## 🧪 Manual Test Checklist

| # | Flow | Expected |
|---|---|---|
| 1 | Admin login | Lands on `/admin/dashboard` with 3 stat cards |
| 2 | Dashboard counts | Match DB counts |
| 3 | Add user (admin) | Modal closes, toast, user appears |
| 4 | Add store (admin) | Searchable owner dropdown, owner required |
| 5 | Users filters | Name / Email / Address / Role all filter |
| 6 | Stores filters | Name / Email / Address all filter |
| 7 | Admin table sorting | Click column header → asc ↔ desc |
| 8 | Admin user detail | Owner shows "Owned stores (N)"; Non-owner has no such card |
| 9 | Admin password change | Redirect to dashboard + green flash |
| 10 | Normal user signup | Auto-login → `/user/stores` |
| 11 | User store search + rate | Overall + own rating shown; click star → toast, updates |
| 12 | Modify rating | Same row updated (no duplicate) |
| 13 | Owner multi-store | `/owner/store` shows all owned stores |
| 14 | Cross-role redirect | Login `admin` → logout → login `user` → `/user/stores` (not admin) |

**Security spot checks:** 403 on wrong role, 401 on missing token, redirect on token deletion, network-error toast when backend is down.

---

## 🐛 Known Limitations

- **No pagination** on admin tables — loads all rows (fine for small datasets)
- **No email password reset** — users change password with current password
- **No profile editing** — only password change is supported (matches challenge spec)
- **JWT is stateless** — after password change, existing tokens stay valid until expiry
- **Single admin creation** via seed — other admins must be created by an existing admin

---

## 📄 License

Built for the **FullStack Intern Coding Challenge (V1.1)**. Internal evaluation use only.