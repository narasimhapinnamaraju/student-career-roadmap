# Student Career Roadmap and Placement Readiness Tracking System

A complete, beginner-friendly web application designed to help Computer Science & Engineering (CSE) students organize, track, and optimize their campus placement preparation journey.

---

## 📌 Problem Statement
Students preparing for campus placements face severe difficulty tracking their progress across multiple distinct preparation areas including Aptitude, Data Structures & Algorithms (DSA), Programming, Core CS (DBMS, OS, Computer Networks), Web Projects, Communication Skills, Resumes, and Technical Mock Interviews. Without a centralized tracking tool, students struggle to identify weak skill gaps and measure their actual readiness for company placement drives.

---

## 🚀 Proposed Solution
This centralized web platform empowers students to:
- Define personalized career targets and company goals.
- Follow a structured 10-category preparation roadmap.
- Create, filter, search, and manage daily preparation tasks.
- Track mastery percentages across core skills.
- Measure a dynamic **Placement Readiness Score (0-100)** using a weighted mathematical model.
- Identify weak skill gaps and receive dynamic study recommendations.
- Maintain daily activity streaks and unlock milestone achievement badges.
- Store all data persistently in browser **LocalStorage** without requiring a backend server or complex database setup.

---

## 🛠️ Technology Stack
- **Frontend Framework**: React 19 + Vite
- **Language**: TypeScript / JavaScript ES6+
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Charts & Visuals**: Recharts
- **Data Persistence**: Browser LocalStorage (JSON)

---

## 📁 Project Folder Structure
```
src/
├── components/
│   ├── Navbar.tsx          # Top navigation header with streak badge & user profile shortcut
│   ├── Sidebar.tsx         # Responsive sidebar menu for 13 main sections
│   ├── Footer.tsx          # Platform footer
│   ├── ProgressCard.tsx    # Reusable metric card component
│   ├── TaskCard.tsx        # Task item component with priority & status controls
│   ├── SkillCard.tsx       # Interactive skill mastery progress card
│   ├── AchievementCard.tsx # Gamified achievement badge UI
│   └── Modal.tsx           # Accessible dialog popup modal
│
├── pages/
│   ├── Landing.tsx         # Modern landing page with hero CTA & benefits
│   ├── Dashboard.tsx       # Student control center with stats, gaps & recommendations
│   ├── CareerGoals.tsx     # Role, target companies & timeline configuration
│   ├── Roadmap.tsx         # 10-category interactive preparation checklist
│   ├── Tasks.tsx           # Search, filter, sort & manage daily tasks
│   ├── Skills.tsx          # Skill progress sliders & level tags
│   ├── Analytics.tsx       # Recharts pie, bar, and line graphs
│   ├── Readiness.tsx       # Placement Readiness Score breakdown
│   ├── Achievements.tsx    # Badge unlock showcase
│   ├── History.tsx         # Preparation activity log timeline
│   ├── Milestones.tsx      # Sequential milestones 1 to 6
│   ├── Profile.tsx         # Student academic profile form
│   └── Settings.tsx        # Export JSON/CSV, import backup, reset demo data
│
├── utils/
│   ├── localStorage.ts     # Safe LocalStorage read/write & export/import
│   ├── calculations.ts     # Readiness score & streak calculation formulas
│   ├── recommendations.ts  # Rule-based dynamic recommendation engine
│   └── achievements.ts     # Badge unlock evaluation logic
│
├── data/
│   └── defaultData.ts      # Sample starter demo dataset ("Narasimha")
│
├── types.ts                # TypeScript interface data blueprints
├── App.tsx                 # Main React router switcher & state controller
├── main.tsx                # React entry point
└── index.css               # Tailwind CSS directives
```

---

## 📊 Placement Readiness Score Calculation
The Placement Readiness Score ($0-100$) is computed using a weighted evaluation across 8 core categories:

$$\text{Readiness Score} = 0.20(\text{DSA}) + 0.15(\text{Aptitude}) + 0.15(\text{Programming}) + 0.15(\text{Projects}) + 0.10(\text{Core CS}) + 0.10(\text{Communication}) + 0.10(\text{Interview Prep}) + 0.05(\text{Resume})$$

### Readiness Levels:
- **0 - 39**: Beginner
- **40 - 59**: Intermediate
- **60 - 79**: Advanced
- **80 - 100**: Interview Ready

---

## 💾 LocalStorage Design
All application data is encapsulated inside a single JSON state object saved in `localStorage.setItem('placement_readiness_tracker_v1')`.

Key properties stored:
- `profile`: Academic & student details
- `careerGoal`: Target role, target companies, deadlines
- `roadmap`: Array of 10-category roadmap items
- `tasks`: Array of daily preparation tasks
- `skills`: Category mastery percentages
- `streak`: Daily active dates and streak count
- `activityHistory`: Chronological log of completed tasks
- `achievements`: Badge unlock statuses

---

## 💻 Local Development Setup

### Step 1: Install Node.js
Ensure Node.js (v18 or higher) is installed on your computer.

### Step 2: Open VS Code
Launch Visual Studio Code and open the project directory.

### Step 3: Open Terminal
Press `Ctrl + ~` (or `Cmd + ~` on Mac) to open the VS Code terminal.

### Step 4: Install Dependencies
Run:
```bash
npm install
```

### Step 5: Start Development Server
Run:
```bash
npm run dev
```

### Step 6: View in Browser
Open `http://localhost:3000` in your web browser.

---

## 🐙 GitHub & Vercel Deployment Instructions

### GitHub Repository Push:
1. Initialize Git repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Student Career Roadmap System"
   ```
2. Create a new public repository on GitHub.
3. Link and push to GitHub:
   ```bash
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

### Vercel / Netlify Deployment:
1. Log into [Vercel](https://vercel.com).
2. Click **"Add New Project"** and select your GitHub repository.
3. Keep default settings (Framework: Vite, Build Command: `npm run build`, Output Directory: `dist`).
4. Click **Deploy**. Your app will be live in 1 minute!

---

## 🔮 Future Enhancements
- Integration with Gemini AI API for personalized AI interview mock feedback.
- Peer-to-peer coding interview practice rooms.
- Push notifications for daily task reminders.
