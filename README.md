# GYLP

Landing Pages + More

# Steel Temple Gyms — JavaScript Full Stack Template

A professional, end-to-end **template project** for gyms and fitness centers built using **HTML, CSS, and JavaScript**, designed for both **potential and current clients**. This template demonstrates how a modern fitness business can manage online presence, client communication, membership payments, and backend administration using simple, flexible technologies.

---

## 🏋️‍♂️ Project Overview

**Steel Temple Gyms** is a fully responsive web template designed to:

1. Showcase gym facilities and offers through a modern landing page.
2. Collect leads and contact requests from potential members.
3. Allow direct online membership purchases via Stripe or Razorpay integration.
4. Automatically generate login credentials upon successful payment.
5. Provide an admin dashboard to track attendance, workout progress, and equipment use.

Built entirely in **JavaScript (Vanilla JS + Node/Express backend)** with optional Firebase Cloud Functions support.

---

## ⚙️ Features

### 🔴 Frontend (Landing Page)

- Responsive design (HTML, CSS, JavaScript)
- Red, White, and Black brand theme
- Image carousel (Gym Exterior, Interior, Equipment)
- Sections:

  - **Hero Section** — call-to-action to join the gym
  - **Contact Section** — lead form + embedded Google Map location
  - **Payment Section** — membership plans and checkout integration

- Smooth scrolling & touch-enabled carousel
- Mobile-friendly navigation (hamburger menu)

### ⚫ Backend (Node.js + Express)

- RESTful API structure
- `/api/leads` — handles contact form submissions
- `/api/create-checkout-session` — connects to Stripe for membership payments
- Stripe webhook listener to confirm successful payments
- Auto-generates temporary login credentials and sends via email/SMS
- MongoDB integration for data storage
- Modular code structure with environment variables in `.env`

### ⚪ Firebase Alternative (Serverless Option)

- Firestore-based database for users, workouts, and leads
- Cloud Functions for Stripe webhook processing
- SendGrid integration for sending welcome emails
- Simple deployment via Firebase CLI

### 🧠 Admin Portal

- Web-based admin dashboard (`admin.html`, `admin.js`, `admin.css`)
- Tracks:

  - Member attendance
  - Daily calories burned and workouts logged
  - Equipment borrowed

- Displays JSON views and supports data refresh and test data insertion

---

## 🧩 Tech Stack

| Layer         | Technology                         | Purpose                                      |
| ------------- | ---------------------------------- | -------------------------------------------- |
| Frontend      | HTML, CSS, Vanilla JS              | Responsive landing page and user interaction |
| Backend       | Node.js + Express                  | API routing, payments, webhook handling      |
| Database      | MongoDB / Firebase Firestore       | User, leads, and gym data storage            |
| Payments      | Stripe API                         | Secure online membership payments            |
| Notifications | Nodemailer / Twilio / SendGrid     | Email and SMS notifications                  |
| Hosting       | Firebase Hosting / Vercel / Render | Deployment options                           |

---

## 🛠️ Setup & Installation

### 1️⃣ Clone Repository

```bash
git clone https://github.com/yourusername/steel-temple-gyms-template.git
cd steel-temple-gyms-template
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Configure Environment

Create a `.env` file using `.env.example` as a reference:

```
PORT=4242
MONGO_URI=mongodb://localhost:27017/steel_temple
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
EMAIL_HOST=smtp.yourdomain.com
EMAIL_USER=your@email.com
EMAIL_PASS=supersecret
TWILIO_SID=your_twilio_sid
TWILIO_AUTH=your_twilio_auth
TWILIO_FROM=+1234567890
```

### 4️⃣ Run Server

```bash
npm run dev
```

Server will start at `http://localhost:4242`

### 5️⃣ Test the Frontend

Open `index.html` in your browser or serve using a lightweight dev server:

```bash
npx serve .
```

Then visit `http://localhost:3000`

---

## 🔐 Security Notes

- Store all sensitive data in `.env` (never commit it)
- Use HTTPS in production for secure Stripe payments
- Validate inputs on both client and server sides
- Regularly rotate API keys and secrets

---

## 🧾 Database Collections

### MongoDB Collections

- `users` — gym members
- `leads` — inquiries from website form
- `memberships` — payment and plan records
- `attendance` — daily check-in/check-out logs
- `workouts` — calorie tracking and activities
- `equipment` — borrowed items tracking

---

## 🧰 Admin Panel Usage

- Visit `/admin.html`
- Displays real-time (or recent) user data
- Click **Refresh** to pull data from API
- Click **Insert Test Data** to simulate example entries for demos

---

## 🚀 Deployment Options

### Option 1 — Node/Express

Host your backend on:

- Render, Railway, or DigitalOcean App Platform
- Connect Stripe webhook URL to `/api/webhooks/stripe`

### Option 2 — Firebase Hosting

- Use Firebase CLI to deploy hosting and Cloud Functions
- Map `/api/**` routes to your Firebase function

---

## 📧 Notifications

**Email:** Sent via Nodemailer (SMTP) or SendGrid.
**SMS:** Optional Twilio/MSG91 integration via `utils/notify.js`.

Sample email:

> _Welcome to Steel Temple Gyms!_ > _Your account ID: #1234_ > _Password: tempPass123_ > _Login at: steeltemplegyms.com/login_

---

## 📦 Project Structure

```
steel-temple-gyms/
│
├── public/
│   ├── index.html
│   ├── admin.html
│   ├── images/
│   └── styles.css
│
├── server.js
├── routes/
│   ├── leads.js
│   └── payments.js
├── utils/
│   └── notify.js
├── functions/ (Firebase alternative)
├── .env.example
├── package.json
└── README.md
```

---

## 🧠 Purpose of Template

This is **not a production app** but a **demonstration template** for potential and current clients to:

- Visualize how their gym’s digital system would function
- Understand end-to-end membership management
- Customize and deploy their own Steel Temple Gym system easily

---

## 🤝 Contributions

Pull requests are welcome for feature improvements and bug fixes.

---

## 🏁 License

MIT License — free for commercial and educational use.

---

### 💬 Credits

Built by **Rajveer Narang** using pure **JavaScript** technologies to empower fitness businesses online.

---
