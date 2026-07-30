# College ERP System

A full-stack College ERP (Enterprise Resource Planning) system built with the MERN stack, featuring role-based dashboards for Admin, Faculty, and Students. Includes attendance tracking, marks management, timetable scheduling, notices, and assignment submissions with cloud file storage.

**Live Demo:** https://college-erp-five-red.vercel.app
**Backend API:** https://college-erp-backend-6yxl.onrender.com

## Features

- **Authentication** — JWT-based auth with access + refresh tokens, role-based access control (Admin/Faculty/Student)
- **Admin Dashboard** — CRUD for students and faculty, analytics dashboard with charts (attendance trends, marks distribution, defaulter tracking)
- **Attendance** — Faculty marks attendance by subject/date; students view attendance percentage with full history
- **Marks** — Faculty enters marks by exam type; students view marks with auto-calculated percentages
- **Timetable** — Day-wise, period-wise schedule management, viewable by all roles
- **Notices** — Role-targeted notice board with email notifications
- **Assignments** — Faculty creates assignments; students submit files via Cloudinary cloud storage
- **Email Notifications** — Automated emails for absences and new notices (Nodemailer)
- **Security** — Helmet for secure headers, rate limiting on login, input validation, NoSQL injection protection
- **Search, Filters & Pagination** — On all major data tables

## Tech Stack

**Frontend:** React (Vite), React Router, Tailwind CSS, Axios, Recharts, React Hot Toast
**Backend:** Node.js, Express.js, MongoDB (Mongoose)
**Auth:** JWT (access + refresh tokens), bcrypt
**File Storage:** Cloudinary
**Email:** Nodemailer
**Testing:** Jest, Supertest
**Deployment:** Vercel (frontend), Render (backend), MongoDB Atlas (database)

## Architecture Decisions

- **Refresh token flow**: Access tokens expire in 15 minutes; refresh tokens (7 days) are stored in httpOnly cookies to reduce XSS risk while keeping users logged in.
- **Role-based middleware**: Backend routes are protected per-role (`isAdmin`, `isFaculty`, `isStudent`), not just hidden in the UI — so API access is enforced server-side.
- **Separate User + Role profiles**: A `User` model handles auth; linked `Student`/`Faculty` models hold role-specific data, keeping auth logic decoupled from domain data.
- **Cloud file storage**: Assignment submissions go to Cloudinary instead of local disk, since local storage doesn't persist on most free hosting platforms.

## Screenshots

*(Add screenshots here — see instructions below)*
![Login](./screenshots/login.png)
![Dashboard](./screenshots/dashboard.png)
![Dashboard](./screenshots/dashboard(1).png)
![Students](./screenshots/students.png)

## Local Setup

### Prerequisites
- Node.js installed
- MongoDB Atlas account (free tier)
- Cloudinary account (free tier)
- Gmail account with App Password (for email features)

### Backend Setup
```bash
cd server
npm install
```

Create a `.env` file in `server/` with:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_refresh_secret
PORT=5000
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
EMAIL_USER=your_email
EMAIL_PASS=your_app_password
```