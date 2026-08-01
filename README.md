# QuickMove AI — Operations Portal

> **AI-Powered Relocation Operations Management System**  
> Submission 2 | AI Operations Engineer Hiring Assignment

---
# Live Demo

### Frontend (Vercel)

https://quickmove-ai-portal-7vr6iejq8-iranna.vercel.app/

### Backend API (Render)

https://quickmove-ai-backend.onrender.com/

## Project Overview

QuickMove AI is a full-stack operations portal that helps relocation teams manage customers, documents, apartments, and operational risk — all driven by an AI Risk Engine that automatically scores every customer and generates actionable recommendations.

The system is built around **one polished operational workflow** that an operations team could realistically use tomorrow:

```
Register → Login → Add Customer → AI Risk Calculated → 
Notifications Generated → Upload Documents → 
Risk Updates Automatically → Dashboard Reflects Live Data → 
Operations Team Monitors via Charts + Insights
```

---

## Architecture

```
┌─────────────────────────────────────┐
│           Frontend (React + Vite)    │
│  - Tailwind CSS v4                  │
│  - React Router v7                  │
│  - Axios + JWT Interceptors         │
│  - Recharts (live charts)           │
└──────────────┬──────────────────────┘
               │ REST API
┌──────────────▼──────────────────────┐
│        Backend (Node + Express)      │
│  - JWT Authentication               │
│  - AI Risk Engine (rule-based)      │
│  - Multer (document uploads)        │
│  - MongoDB Aggregation              │
└──────────────┬──────────────────────┘
               │ Mongoose ODM
┌──────────────▼──────────────────────┐
│         MongoDB Atlas                │
│  - Customers, Documents             │
│  - Notifications, Apartments        │
│  - Users                            │
└─────────────────────────────────────┘
```

---

## Feature Status

| Feature | Status | Notes |
|---|---|---|
| User Registration | ✅ Done | Role-based (admin/operations/customer) |
| User Login / JWT | ✅ Done | 7-day token, localStorage |
| Protected Routes | ✅ Done | Token-gated |
| Customer CRUD | ✅ Done | Add, Edit, Delete, Search, Filter |
| AI Risk Engine | ✅ Done | Rule-based, auto-calculates on every change |
| Document Upload | ✅ Done | Multer, per-customer |
| Document Delete | ✅ Done | Risk recalculates after delete |
| Required Doc Checklist | ✅ Done | 4 required docs tracked |
| Notification System | ✅ Done | Auto-generated for all operations |
| Mark Notification Read | ✅ Done | Click to mark, "Mark All" button |
| Dashboard KPI Cards | ✅ Done | Live from MongoDB |
| AI Operations Center | ✅ Done | Live High/Medium/Low/Alerts counts |
| AI Insights Panel | ✅ Done | Top risk customers + upcoming moves |
| Monthly Relocations Chart | ✅ Done | Grouped by moveDate, with loading states |
| Status Distribution Chart | ✅ Done | Dual tab: By Status + By Risk Level |
| Relocation Analytics | ✅ Done | Live progress bars |
| Apartment CRUD | ✅ Done | Full management |
| Environment Variables | ✅ Done | Frontend + Backend |
| Seed Script | ✅ Done | 12 customers + demo admin |
| Apartment Recommendation Engine | ❌ Not Built | Documented limitation |
| Timeline Generator | ❌ Not Built | Documented limitation |
| Customer Support Queue | ❌ Not Built | Documented limitation |

---

## AI Risk Engine

**Rule-based scoring system — no external AI APIs required.**

### Scoring Rules

| Rule | Condition | Points |
|---|---|---|
| Move Date | ≤ 3 days | +40 |
| Move Date | ≤ 7 days | +25 |
| Move Date | ≤ 14 days | +10 |
| Apartment | Not Assigned | +25 |
| Documents | 0/4 uploaded | +30 |
| Documents | 1/4 uploaded | +20 |
| Documents | 2-3/4 uploaded | +10 |
| Status | Pending | +15 |
| Status | In Progress | +5 |

### Risk Levels

| Score | Level | Priority |
|---|---|---|
| ≥ 85 | High | Critical |
| ≥ 70 | High | High |
| ≥ 35 | Medium | Medium |
| < 35 | Low | Low |

### Required Documents (per customer)

1. ID Proof
2. Lease Copy
3. Address Proof
4. Rental Agreement

Risk is **automatically recalculated** after every:
- Customer add / update
- Document upload
- Document delete

---

## API Reference

### Authentication
| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login + get JWT token |

### Customers
| Method | Route | Description |
|---|---|---|
| GET | `/api/customers` | Get all customers |
| GET | `/api/customers/stats` | Dashboard aggregation (live counts) |
| POST | `/api/customers` | Add customer (triggers risk calc) |
| PUT | `/api/customers/:id` | Update customer (recalcs risk) |
| DELETE | `/api/customers/:id` | Delete customer + their documents |

### Documents
| Method | Route | Description |
|---|---|---|
| POST | `/api/documents/upload/:customerId` | Upload document (recalcs risk) |
| GET | `/api/documents/:customerId` | Get all docs for customer |
| DELETE | `/api/documents/:id` | Delete document (recalcs risk) |

### Notifications
| Method | Route | Description |
|---|---|---|
| GET | `/api/notifications` | Get all notifications |
| PUT | `/api/notifications/:id` | Mark notification as read |

### Apartments
| Method | Route | Description |
|---|---|---|
| GET | `/api/apartments` | Get all apartments |
| POST | `/api/apartments` | Add apartment |
| PUT | `/api/apartments/:id` | Update apartment |
| DELETE | `/api/apartments/:id` | Delete apartment |

---

## Installation

### Prerequisites

- Node.js v18+
- npm v9+
- MongoDB Atlas account (or local MongoDB)

### 1. Clone the Repository

```bash
git clone <repo-url>
cd quickmove-ai-portal
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Copy the environment file:

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_secure_secret_here
FRONTEND_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Copy the environment file:

```bash
cp .env.example .env
```

Edit `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

### 4. Seed the Database (Optional)

```bash
cd backend
node seed.js
```

This creates 12 realistic customers and 1 demo admin user.

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Default |
|---|---|---|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` |
| `MONGO_URI` | MongoDB connection string | Required |
| `JWT_SECRET` | JWT signing secret (min 32 chars) | Required |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:5173` |

### Frontend (`frontend/.env`)

| Variable | Description | Default |
|---|---|---|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

---

## Demo Credentials

After running `node seed.js`:

| Field | Value |
|---|---|
| Email | `admin@quickmove.ai` |
| Password | `Admin@123` |
| Role | `admin` |

---

## Deployment Guide

### Backend → Render

1. Create a new **Web Service** on Render
2. Connect your GitHub repository
3. Set **Root Directory** to `backend`
4. **Build Command**: `npm install`
5. **Start Command**: `npm start`
6. Add environment variables:
   - `MONGO_URI` — your Atlas connection string
   - `JWT_SECRET` — secure random string
   - `NODE_ENV` — `production`
   - `FRONTEND_URL` — your Vercel frontend URL

### Frontend → Vercel

1. Create a new project on Vercel
2. Connect your GitHub repository
3. Set **Root Directory** to `frontend`
4. **Build Command**: `npm run build`
5. **Output Directory**: `dist`
6. Add environment variable:
   - `VITE_API_URL` — your Render backend URL + `/api`

### MongoDB → Atlas

1. Create a free cluster on [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a database user
3. Whitelist all IPs (0.0.0.0/0) or your Render IP
4. Copy the connection string to your `MONGO_URI`

---

## Workflow Demo

```
1. Open https://quickmove-ai.vercel.app
2. Register a new account (or use demo credentials)
3. Login → redirect to Admin Dashboard
4. Click "+ Add Customer"
   → Fill name, cities, move date, status
   → Backend calculates AI Risk immediately
   → Notifications generated
   → Dashboard stats update
5. Click on a customer row to view details
   → See Risk Score, Priority, Recommendation, Reason
   → AI tells you exactly why this is High/Medium/Low
6. Navigate to Documents
   → Select the customer from dropdown
   → Upload documents (ID Proof, Lease Copy, etc.)
   → Checklist shows which are uploaded ✅ / missing ❌
   → Risk score recalculates after each upload
7. Return to Dashboard
   → AI Operations Center shows live counts
   → Charts update with real data
   → AI Insights shows upcoming moves + high-risk list
```

---

## Known Limitations

### Not Built (Out of Scope)

1. **Apartment Recommendation Engine**
   - Would match customers to available apartments based on move date, budget, city
   - Requires apartment availability tracking (not implemented)

2. **Timeline Generator**
   - Would auto-create packing, transport, handover schedules per customer
   - Requires workflow template engine (not implemented)

3. **Customer Support Queue**
   - Would allow customers to raise tickets and track resolution
   - Requires a ticketing/messaging system (not implemented)

### Technical Limitations

- No real-time WebSocket updates — page refresh / component remount required to see latest data
- Document uploads stored locally on server (`uploads/` folder) — production would use S3 or Cloudinary
- JWT stored in localStorage — production should use HttpOnly cookies
- No email notifications — operations team must check dashboard manually

---

## Project Structure

```
quickmove-ai-portal/
├── backend/
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js       # Register, Login
│   │   ├── customerController.js   # CRUD + stats + risk
│   │   ├── documentController.js   # Upload, delete + risk recalc
│   │   ├── notificationController.js
│   │   └── apartmentController.js
│   ├── middleware/
│   │   └── upload.js               # Multer config
│   ├── models/
│   │   ├── Customer.js             # Enhanced with AI fields
│   │   ├── Document.js
│   │   ├── Notification.js
│   │   ├── Apartment.js
│   │   └── User.js
│   ├── routes/
│   │   ├── customerRoutes.js       # Includes /stats
│   │   ├── documentRoutes.js
│   │   ├── notificationRoutes.js
│   │   ├── apartmentRoutes.js
│   │   └── authRoutes.js
│   ├── services/
│   │   └── riskEngine.js           # AI Risk scoring (rule-based)
│   ├── seed.js                     # Database seeder
│   ├── server.js
│   └── .env.example
│
└── frontend/
    └── src/
        ├── api/                    # Axios instances (env-aware)
        ├── components/
        │   ├── charts/             # Live Recharts components
        │   ├── documents/          # Upload + table
        │   ├── apartments/         # CRUD components
        │   ├── AIInsights.jsx      # Live insights panel
        │   ├── CustomerTable.jsx   # CRUD table
        │   ├── CustomerDetailsModal.jsx  # Enhanced with AI fields
        │   ├── KPICards.jsx        # Live KPIs
        │   └── Topbar.jsx          # Notifications
        ├── pages/
        │   ├── AdminDashboard.jsx  # Main dashboard (live data)
        │   ├── Documents.jsx
        │   ├── Apartments.jsx
        │   ├── Login.jsx
        │   └── Register.jsx
        └── .env.example
```

---

## Future Improvements

1. **Real-time Updates** — Add Socket.io for live dashboard updates without refresh
2. **Email Alerts** — Nodemailer integration for high-risk customer emails
3. **Export Reports** — PDF/CSV export of customer risk reports
4. **Role-based Views** — Different dashboards per role (admin vs operations)
5. **Document Viewer** — In-browser PDF/image preview
6. **Audit Logs** — Track who made changes and when
7. **S3 Document Storage** — Replace local Multer storage with AWS S3
8. **Multi-tenant** — Support multiple relocation companies

---

*Built for the AI Operations Engineer Assignment | QuickMove AI v2.0*
