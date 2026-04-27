# Placement Support Management System

A comprehensive, full-stack web application designed to streamline campus placements and training for colleges. This platform facilitates seamless interaction between Students, Faculty, Placement Officers (TPOs), and Admins.

## 🚀 Key Features

### 🏢 Core Placement Management
- **Role-Based Access Control**:
  - **Admin**: Full system control, user management (Admin, TPO, Faculty, Student), and master configurations.
  - **TPO/Staff**: Manage placement drives, student profiles, and batch allocations.
  - **Faculty**: Handle training schedules, track student attendance, and monitor progress.
  - **Student**: Track eligibility, apply for drives, view training schedules, and monitor attendance records.
- **Placement Dashboard**: Real-time analytics on placement status, active drives, and offer distributions.
- **Drive Management**: Integrated system for posting job drives, eligibility checking, and application tracking.

### 🛡 Security Enhancements (Hardening Phase)
- **Global Authentication**: "Closed-by-Default" architecture; all API routes require valid JWTs unless explicitly whitelisted.
- **Secure Secrets Management**: Hardcoded fallbacks removed; server fails securely without `JWT_SECRET`.
- **Advanced Middleware**:
  - **Rate Limiting**: Protects against abuse and DDoS attacks.
  - **CSRF Protection**: Secures state-changing requests.
  - **Input Validation**: Strict request validation using Zod/Joi.
  - **Soft Delete**: Data retention with `is_deleted` flags across all models.
- **Secure Onboarding**:
  - **Randomized Passwords**: New accounts are created with strong, 12-character random alphanumeric passwords.
  - **Forced Password Change**: `mustChangePassword` flag is enforced on first login.

### 🎓 CRT (Campus Recruitment Training) Module
- **Batch Management**:
  - **Marks-Based Allocation**: Automatically or manually group students into batches based on CRT marks.
  - **CSV Import**: Batch import student marks to update eligibility and performance data.
- **Training Scheduling**: Multi-step wizard for creating complex training periods with assigned faculty and room numbers.
- **Advanced Attendance System**:
  - **Session Tracking**: Support for multiple sessions (Morning/Afternoon) per day.
  - **Flexible Marking**: Faculty can mark attendance for active or completed schedules if pending.
  - **Progress Visuals**: Real-time progress bars for faculty and students.
  - **Completion Lock**: Automated locking of schedules once all required attendance is marked.

### 👥 Faculty & Student Management
- **Faculty Management**: Admin-controlled faculty profiles, subject assignments, and schedule mapping.
- **Student Profiles**: Detailed profiles with academic history, resume uploads, and placement tracking.

## 🛠 Tech Stack

- **Frontend**: Next.js 15 (App Router), Tailwind CSS, Lucide React, Axios, Radix UI.
- **Backend**: Node.js, Express.js, TypeScript.
- **Database**: PostgreSQL (Supabase), Prisma ORM.
- **Storage**: AWS S3 (for student profile documents).
- **Security**: Helmet, CORS, Rate-Limit, CSURF (custom implementation).

## ⚙️ Setup & Installation

### 1. Prerequisites
- Node.js (v18+)
- PostgreSQL Database URL
- AWS S3 Credentials (for full profile functionality)

### 2. Backend Setup
1. **Clone & Install**:
   ```bash
   npm install
   ```
2. **Environment Configuration**:
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="postgresql://..."
   JWT_SECRET="your_secret"
   PORT=5000
   FRONTEND_URL="http://localhost:3001"
   ```
3. **Database Initialization**:
   ```bash
   npx prisma generate
   npx prisma db push
   # Optional: Seed initial roles and test data
   npx tsx prisma/seed.ts
   ```
4. **Start Server**:
   ```bash
   npm run dev
   ```
   *Backend runs on `http://localhost:5000`*

### 3. Frontend Setup
1. **Install Dependencies**:
   ```bash
   cd frontend
   npm install
   ```
2. **Environment Configuration**:
   Create `.env.local` in `frontend/`:
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
   ```
3. **Start Development Server**:
   ```bash
   npm run dev -- -p 3001
   ```
   *Client runs on `http://localhost:3001`*

## 🔑 Default Test Credentials (from Seed)

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@example.com` | `password123` |
| **TPO** | `tpo1@example.com` | `password123` |
| **Faculty** | `faculty1@example.com` | `password123` |
| **Student** | `student1@example.com` | `password123` |

## 🏗 Architecture Overview

The system follows a modern full-stack architecture with a clear separation of concerns:

### 📱 Frontend (Next.js 15)
- **App Router**: Uses the latest Next.js 15 App Router for routing and layouts.
- **Client Components**: Interactive elements built with React 19.
- **Tailwind CSS**: Utility-first CSS framework for modern styling.
- **Context API**: Managed state for Authentication (AuthContext).
- **Service Layer**: Axios-based API calls to the backend.

### ⚙️ Backend (Node.js/Express)
- **Modular Design**: Hybrid structure with feature modules and specialized controllers.
- **Controllers**: Handle HTTP requests and orchestrate service calls.
- **Services**: Contain business logic and database interactions.
- **Prisma ORM**: Type-safe database access for PostgreSQL.
- **Middlewares**: Custom logic for authentication, error handling, and validation.

### 🗄 Database (PostgreSQL)
- **Hosted on Supabase**: Scalable relational database.
- **Prisma Schema**: Centralized source of truth for database models.

---

## 📂 Detailed Project Structure

### 🌐 Root Directory
- `app.ts`: Main Express application configuration.
- `server.ts`: Entry point for the backend server.
- `package.json`: Project dependencies and scripts.
- `prisma/`: Database schema and migration files.
  - `schema.prisma`: Prisma data model definition.
  - `seed.ts`: Seed script for initial database data.

### 🛡 Backend Source (`src/`)
- `config/`: Application configuration (Prisma, Environment, Constants).
- `controllers/`: Global and Feature Controllers:
  - `faculty.controller.ts`: Faculty management logic.
  - `batches.controller.ts`: Batch operations.
  - `schedule.controller.ts`: Schedule management.
  - `attendance.controller.ts`: Attendance marking.
- `middlewares/`: Security and utility middlewares:
  - `auth.middleware.ts`: JWT verification.
  - `rateLimit.middleware.ts`: API rate limiting.
  - `csrf.middleware.ts`: Anti-CSRF token handling.
  - `softDelete.middleware.ts`: Soft delete interceptors.
- `modules/`: Feature-specific modules (Services & logic):
  - `auth/`: Login, registration, and token management.
  - `student/`: Student profiles and academic records.
  - `crt/`: Core CRT logic (Batch Allocation, Analytics).
  - `placement/`: Placement drives and application tracking.
  - `application/`: Student job application logic.
  - `announcement/`: System-wide notifications.
- `routes/`: Express route definitions (mapping to controllers).
- `services/`: specialized services.
- `utils/`: Common utility functions (Email, Pagination, S3, Response, Encryption).

### 🎨 Frontend Source (`frontend/`)
- `src/app/`: Next.js App Router structure.
  - `(auth)/`: Authentication pages (Login).
  - `(dashboard)/`: Role-specific dashboard layouts and pages:
    - `admin/`: Administrator views (Users, Batches, Schedule, Analytics, Faculty).
    - `staff/`: Faculty views (Schedule, Attendance, Student lists).
    - `student/`: Student views (Profile, Schedule, Applications).
- `src/components/`: Reusable UI components.
  - `ui/`: Core design system components (Button, Input, Card, Table, etc.).
  - `Header.tsx`, `Sidebar.tsx`: Professional navigation layout.
- `src/contexts/`: React Contexts (AuthContext for global user state).
- `src/lib/`: Library configurations (Axios instance, global types).
- `src/types/`: TypeScript interfaces for the frontend.

### 🛠 Utility Scripts (`scripts/`)
- `create_user.ts`: Helper to manually create users.
- `check_user.ts`: Verify user existence and role.
- `check_faculty_data.ts`: Debugging tool for faculty records.
- `sync_faculty_profiles.ts`: Sync user data with faculty records.
- `fix_faculty_profiles.ts`: Repair inconsistent faculty data.
- `fix_placements.ts`: Maintenance script for placement statistics.

---

## 🛠 Maintenance Scripts
- **Create User**: `npx tsx scripts/create_user.ts`
- **Check User**: `npx tsx scripts/check_user.ts`
- **Sync Faculty Profiles**: `npx tsx scripts/sync_faculty_profiles.ts`
- **Fix Faculty Data**: `npx tsx scripts/fix_faculty_profiles.ts`
- **Fix Placement Stats**: `npx tsx prisma/fix_placements.ts`

---
*Developed for efficient placement management and student training excellence.*
