#  MAYALU —  Dating Platform

A modern, calm, and emotionally intentional dating platform designed for Nepali users.
Unlike traditional swipe-heavy apps, **MAYALU focuses on meaningful connections, simplicity, and clean user experience.**

---

##  Project Vision

MAYALU is built to create a **safe, warm, and respectful dating environment** where users connect with intention — not endless swiping.

> “Dating with warmth, not noise.”

---

## Tech Stack

### Frontend

*  React (Vite)
*  Tailwind CSS
*  Component-based architecture

### Backend

*  PHP Laravel
*  REST API (Authentication, Matching, Chat)

---

##  Project Structure

```bash
project-root/
│
├── backend/          # Laravel API
│   ├── app/
│   ├── routes/
│   ├── database/
│   └── ...
│
├── src/              # React frontend
│   ├── components/
│   ├── pages/
│   ├── features/
│   ├── assets/
│   └── ...
│
├── public/
├── index.html
└── package.json
```

---

##  Core Features (MVP)

*  User Authentication ( Google / Email)
*  Profile Creation & Onboarding
*  Like & Match System
*  Swipe Interface (Clean & Minimal)
*  Real-time Chat (basic)
*  Focused UX (no clutter, intentional flow)

---

##  User Flow

```text
Landing Page
   ↓
Signup / Login
   ↓
Onboarding (Profile Setup)
   ↓
Swipe / Discover Users
   ↓
Match
   ↓
Chat
```

---

##  Design Philosophy

* Minimal & clean UI
* Soft romantic color palette
* Emotional, calm experience
* One primary action per screen
* Mobile-first but desktop-friendly

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/mayalu.git
cd mayalu
```

---

### 2. Setup Frontend

```bash
npm install
npm run dev
```

---

### 3. Setup Backend (Laravel)

```bash
cd backend

composer install
cp .env.example .env
php artisan key:generate

php artisan migrate

php artisan serve
```

---

##  Environment Variables

Create `.env` files for both frontend and backend.

### Backend (.env example)

```env
APP_NAME=Mayalu
APP_ENV=local
APP_KEY=base64:...
APP_URL=http://localhost:8000

DB_DATABASE=mayalu
DB_USERNAME=root
DB_PASSWORD=
```

---

## 📡 API Overview (Basic)

* `POST /api/register`
* `POST /api/login`
* `GET /api/users`
* `POST /api/like`
* `POST /api/match`
* `GET /api/messages`
* `POST /api/message`

---

##  Future Improvements

* Notifications
*  Mobile App (React Native)
*  Smart Matching Algorithm
*  Profile Verification
* Multi-language (Nepali + English)

---

## 🤝 Contributing

Contributions are welcome!

* Fork the repo
* Create a new branch
* Submit a pull request

---

## 📄 License

This project is open-source and available under the MIT License.

---

## 💡 Author

Built with ❤️ for meaningful connections.

## RUP SIMKHADA
