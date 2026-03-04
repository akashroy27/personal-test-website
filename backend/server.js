const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'data.json');

// Initialize data
const defaultData = {
  profile: {
    name: "আপনার নাম",
    title: "Software Developer & Creative Thinker",
    bio: "আমি একজন passionate developer যিনি নতুন প্রযুক্তি শিখতে ভালোবাসেন। কোড লেখা, গান শোনা এবং নতুন জায়গা explore করা আমার শখ।",
    email: "email@example.com",
    phone: "+880 1XXXXXXXXX",
    location: "ঢাকা, বাংলাদেশ",
    avatar: null,
    social: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    }
  },
  blogs: [
    {
      id: 1,
      title: "আমার প্রথম ব্লগ পোস্ট",
      content: "এটি আমার প্রথম ব্লগ পোস্ট। এখানে আমি আমার জীবনের গল্প, অভিজ্ঞতা এবং চিন্তাভাবনা শেয়ার করবো।",
      date: "2025-03-01",
      tags: ["জীবন", "অভিজ্ঞতা"],
      coverColor: "#667eea"
    }
  ],
  gallery: [
    {
      id: 1,
      title: "প্রথম ছবি",
      description: "একটি স্মরণীয় মুহূর্ত",
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500",
      date: "2025-03-01"
    }
  ],
  dailyUpdates: [
    {
      id: 1,
      date: "2025-03-05",
      tasks: [
        { text: "নতুন প্রজেক্ট শুরু করলাম", done: true },
        { text: "React শিখলাম", done: true },
        { text: "ব্যায়াম করলাম", done: false }
      ],
      mood: "😊",
      note: "আজকে একটি দারুণ দিন ছিল!"
    }
  ]
};

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2));
    return defaultData;
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// Routes
app.get('/api/profile', (req, res) => {
  const data = loadData();
  res.json(data.profile);
});

app.put('/api/profile', (req, res) => {
  const data = loadData();
  data.profile = { ...data.profile, ...req.body };
  saveData(data);
  res.json(data.profile);
});

app.get('/api/blogs', (req, res) => {
  const data = loadData();
  res.json(data.blogs.sort((a, b) => new Date(b.date) - new Date(a.date)));
});

app.post('/api/blogs', (req, res) => {
  const data = loadData();
  const blog = { ...req.body, id: Date.now() };
  data.blogs.push(blog);
  saveData(data);
  res.json(blog);
});

app.put('/api/blogs/:id', (req, res) => {
  const data = loadData();
  const idx = data.blogs.findIndex(b => b.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  data.blogs[idx] = { ...data.blogs[idx], ...req.body };
  saveData(data);
  res.json(data.blogs[idx]);
});

app.delete('/api/blogs/:id', (req, res) => {
  const data = loadData();
  data.blogs = data.blogs.filter(b => b.id !== parseInt(req.params.id));
  saveData(data);
  res.json({ success: true });
});

app.get('/api/gallery', (req, res) => {
  const data = loadData();
  res.json(data.gallery);
});

app.post('/api/gallery', (req, res) => {
  const data = loadData();
  const item = { ...req.body, id: Date.now() };
  data.gallery.push(item);
  saveData(data);
  res.json(item);
});

app.delete('/api/gallery/:id', (req, res) => {
  const data = loadData();
  data.gallery = data.gallery.filter(g => g.id !== parseInt(req.params.id));
  saveData(data);
  res.json({ success: true });
});

app.get('/api/updates', (req, res) => {
  const data = loadData();
  res.json(data.dailyUpdates.sort((a, b) => new Date(b.date) - new Date(a.date)));
});

app.post('/api/updates', (req, res) => {
  const data = loadData();
  const update = { ...req.body, id: Date.now() };
  data.dailyUpdates.push(update);
  saveData(data);
  res.json(update);
});

app.put('/api/updates/:id', (req, res) => {
  const data = loadData();
  const idx = data.dailyUpdates.findIndex(u => u.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  data.dailyUpdates[idx] = { ...data.dailyUpdates[idx], ...req.body };
  saveData(data);
  res.json(data.dailyUpdates[idx]);
});

app.delete('/api/updates/:id', (req, res) => {
  const data = loadData();
  data.dailyUpdates = data.dailyUpdates.filter(u => u.id !== parseInt(req.params.id));
  saveData(data);
  res.json({ success: true });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
