# 🎯 SkillPath — Personalized Skill Roadmap Generator

A full-stack MERN application that generates personalized learning roadmaps for tech careers, featuring 3D visualizations, XP progression, and progress tracking.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, Tailwind CSS, Framer Motion |
| 3D Engine | Three.js + React Three Fiber + Drei |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Charts | Recharts |
| State | React Context + Zustand |

---

## 📁 Project Structure

```
skillpath/
├── backend/
│   ├── config/
│   │   ├── db.js              # MongoDB connection
│   │   └── seed.js            # Database seeder
│   ├── middleware/
│   │   └── auth.js            # JWT middleware
│   ├── models/
│   │   ├── User.js            # User model
│   │   ├── Skill.js           # Skill model
│   │   ├── Roadmap.js         # Roadmap model
│   │   ├── Progress.js        # Progress tracking model
│   │   └── Resource.js        # Learning resource model
│   ├── routes/
│   │   ├── auth.js            # Auth routes (register, login, me)
│   │   ├── skills.js          # Skill CRUD routes
│   │   ├── roadmaps.js        # Roadmap routes + enrollment
│   │   ├── progress.js        # Progress tracking routes
│   │   └── resources.js       # Learning resources routes
│   ├── server.js              # Express app entry point
│   ├── .env.example           # Environment variables template
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── 3d/
    │   │   │   ├── SkillGalaxy.jsx    # 3D interactive skill galaxy
    │   │   │   └── DashboardOrb.jsx   # Animated 3D orb widget
    │   │   ├── layout/
    │   │   │   └── AppLayout.jsx      # Main app layout + sidebar
    │   │   └── ui/
    │   │       └── LoadingScreen.jsx  # Full-screen loader
    │   ├── context/
    │   │   └── AuthContext.jsx        # Auth state management
    │   ├── pages/
    │   │   ├── LandingPage.jsx        # Public landing with 3D hero
    │   │   ├── LoginPage.jsx          # Login form
    │   │   ├── RegisterPage.jsx       # Multi-step registration
    │   │   ├── DashboardPage.jsx      # Main dashboard
    │   │   ├── CareerSelectPage.jsx   # Career path selector
    │   │   ├── RoadmapPage.jsx        # Galaxy + Timeline view
    │   │   ├── ProgressPage.jsx       # Analytics dashboard
    │   │   ├── ResourcesPage.jsx      # Learning resources
    │   │   └── SkillDetailPage.jsx    # Individual skill view
    │   ├── styles/
    │   │   └── index.css              # Global styles + Tailwind
    │   ├── utils/
    │   │   └── api.js                 # Axios instance + interceptors
    │   ├── App.jsx                    # Router config
    │   └── index.js                   # Entry point
    ├── tailwind.config.js
    └── package.json
```

---

## ⚙️ Local Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier works)
- npm or yarn

---

### 1. Clone & Install

```bash
# Clone the repo
git clone <your-repo-url>
cd skillpath

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

---

### 2. Configure Environment

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/skillpath
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

**MongoDB Atlas Setup:**
1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Replace `<username>` and `<password>` in MONGO_URI

---

### 3. Seed the Database

```bash
cd backend
npm run seed
```

This creates:
- 20+ skills across 5 career categories
- 5 career roadmaps (Web Dev, Data Science, DevOps, Mobile, Cybersecurity)
- Curated learning resources for each skill

---

### 4. Run the Application

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# Server starts on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm start
# App opens on http://localhost:3000
```

---

## 🌐 API Reference

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login + get JWT |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/profile` | Update profile |

### Skills
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/skills` | List all skills (filterable) |
| GET | `/api/skills/:id` | Get single skill |

### Roadmaps
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/roadmaps` | List all roadmaps |
| GET | `/api/roadmaps/:id` | Get roadmap with skills |
| POST | `/api/roadmaps/:id/enroll` | Enroll in roadmap |

### Progress
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/progress/user` | Get user's progress + stats |
| POST | `/api/progress/update` | Update skill progress |
| GET | `/api/progress/roadmap/:id` | Roadmap-specific progress |

### Resources
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/resources` | List resources (filterable by skill/type) |

---

## 🎮 Features

### 3D Skill Galaxy
- Interactive Three.js visualization
- Skills displayed as floating planets
- Category-based color coding
- Click planets to inspect skill details
- Auto-rotating with manual orbit control

### XP & Leveling System
- Earn XP by completing skills
- Level up every 500 XP
- Daily streak tracking
- Visual progress indicator

### Career Roadmaps
- Web Development (8 skills)
- Data Science (4 skills)
- DevOps (4 skills)
- Mobile Development (3 skills)
- Cybersecurity (2 skills)

### Progress Analytics
- Pie chart: skill status distribution
- Bar chart: category breakdown
- Weekly activity area chart
- Filterable skill table

---

## 🚢 Deployment

### Frontend → Vercel
```bash
cd frontend
npm run build
# Deploy build/ to Vercel
```

### Backend → Render
1. Push backend to GitHub
2. Create Web Service on Render
3. Set environment variables
4. Deploy

### Database → MongoDB Atlas
Already configured — just ensure network access allows Render's IPs.

---

## 🔮 Future Features
- AI-generated learning paths (OpenAI integration)
- AI chatbot mentor
- Gamification & leaderboard
- Mobile app (React Native)
- Social features (friend progress)
- Certificate generation on roadmap completion

---

## 📄 License
MIT License — free for personal and educational use.
