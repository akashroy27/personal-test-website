# 🌟 আমার ব্যক্তিগত ওয়েবসাইট

একটি সম্পূর্ণ পার্সোনাল ওয়েবসাইট — ব্লগ, ফটো গ্যালারি, দৈনিক আপডেট এবং প্রোফাইল সহ।

## 📁 প্রজেক্ট স্ট্রাকচার

```
personal-website/
├── backend/          ← Node.js + Express API
│   ├── server.js     ← সব API routes
│   ├── data.json     ← JSON ডেটাবেস (auto-create)
│   └── package.json
└── frontend/         ← React + Vite
    ├── src/
    │   ├── App.jsx   ← সব UI কোড
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## 🚀 সেটআপ ও চালানো

### ধাপ ১ — Backend চালু করুন

```bash
cd backend
npm install
npm start
# Server চলবে: http://localhost:5000
```

### ধাপ ২ — Frontend চালু করুন

```bash
cd frontend
npm install
npm run dev
# Website খুলবে: http://localhost:3000
```

## ✨ ফিচারসমূহ

| ফিচার | বিবরণ |
|-------|-------|
| 🏠 **হোম** | প্রোফাইল overview, stats, সাম্প্রতিক কন্টেন্ট |
| 👤 **প্রোফাইল** | ব্যক্তিগত তথ্য, সোশ্যাল লিংক, এডিট করার সুবিধা |
| ✍️ **ব্লগ** | পোস্ট লেখা, পড়া, সম্পাদনা ও মুছে ফেলা |
| 🖼️ **গ্যালারি** | ছবি যোগ করা, lightbox ভিউ, মুছে ফেলা |
| 📅 **আপডেট** | দৈনিক task tracker, mood, progress bar |

## 🔌 API Endpoints

```
GET/PUT  /api/profile        → প্রোফাইল
GET/POST /api/blogs          → ব্লগ তালিকা ও নতুন পোস্ট
PUT/DEL  /api/blogs/:id      → আপডেট/মুছুন
GET/POST /api/gallery        → গ্যালারি
DEL      /api/gallery/:id    → মুছুন
GET/POST /api/updates        → দৈনিক আপডেট
PUT/DEL  /api/updates/:id    → আপডেট/মুছুন
```

## 🎨 টেক স্ট্যাক

- **Frontend**: React 18, Vite
- **Backend**: Node.js, Express
- **Database**: JSON file (সহজ ও portable)
- **ডিজাইন**: Dark theme, বাংলা টাইপোগ্রাফি
