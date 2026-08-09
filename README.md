# 🚀 CareerPilot

### AI-Powered Career Guidance Platform for Students

CareerPilot is a web-based career guidance platform designed to help students **explore career options, discover opportunities, build personalized roadmaps, and get career assistance** in one place.

The goal of CareerPilot is simple:

> **Help students make better and more informed career decisions.**

---

## 🎯 Problem Statement

Students often struggle to decide which career path is right for them.

They may have questions such as:

* Which career should I choose?
* What skills are required for a particular career?
* What should I learn next?
* Where can I find internships and job opportunities?
* How can I plan my career journey?
* Where can I get guidance when I am confused?

Career information is often scattered across multiple websites and platforms, making the process confusing and time-consuming.

### 💡 Our Solution

**CareerPilot** brings career guidance, opportunities, roadmaps, and an assistant into a single platform.

It helps students move from:

**Career Confusion → Career Exploration → Skill Development → Opportunities → Career Growth**

---

## ✨ Key Features

### 🤖 AI Career Assistant

CareerPilot provides an assistant that helps students with career-related questions and guidance.

Students can use it to get help with:

* Career exploration
* Skill-related questions
* Learning guidance
* Career planning
* General career assistance

---

### 🧭 Career Roadmaps

Students can explore structured career roadmaps to understand:

* What skills they need
* What they should learn
* Possible learning paths
* Steps toward their target career

This helps students convert a long-term career goal into manageable steps.

---

### 💼 Opportunities

CareerPilot provides an opportunity-focused section where students can explore career-related opportunities such as:

* Internships
* Jobs
* Career opportunities

The aim is to connect students with opportunities relevant to their career journey.

---

### 📊 Student Dashboard

The dashboard provides students with a centralized place to access their CareerPilot journey.

Students can navigate between:

* Career guidance
* Opportunities
* Roadmaps
* Profile
* Career Assistant

---

### 👤 Student Profile

Students can maintain their profile and keep relevant career information in one place.

This can help create a more personalized career guidance experience.

---

## 🏗️ System Architecture

```text
                    ┌─────────────────────┐
                    │       Student       │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   React Frontend    │
                    │                     │
                    │ • Dashboard        │
                    │ • Profile           │
                    │ • Roadmaps          │
                    │ • Opportunities     │
                    │ • AI Assistant      │
                    └──────────┬──────────┘
                               │
                          API Requests
                               │
                               ▼
                    ┌─────────────────────┐
                    │   Node.js Backend   │
                    │                     │
                    │ • Server            │
                    │ • APIs              │
                    │ • Application Logic │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │       Database      │
                    └─────────────────────┘
```

---

## 🛠️ Tech Stack

### Frontend

* React.js
* JavaScript
* HTML5
* CSS3

### Backend

* Node.js
* Express.js

### Database

* SQLite

### Development Tools

* Git
* GitHub
* Visual Studio Code
* npm

---

## 📂 Project Structure

```text
careerpilot/
│
├── backend/
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   │
│   │   └── pages/
│   │       ├── Assistant.js
│   │       ├── Dashboard.js
│   │       ├── Home.js
│   │       ├── Opportunities.js
│   │       ├── Profile.js
│   │       └── Roadmap.js
│   │
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

---

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Pratiksha0208/careerpilot.git
```

Navigate into the project:

```bash
cd careerpilot
```

---

## ▶️ Run the Backend

Open a terminal and run:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Start the backend:

```bash
node server.js
```

---

## ▶️ Run the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm start
```

The application will open in your browser.

---

## 🔄 How CareerPilot Works

```text
        Student
           │
           ▼
    ┌───────────────┐
    │ CareerPilot   │
    └───────┬───────┘
            │
     ┌──────┼───────────────┐
     ▼      ▼               ▼
  Explore  Assistant    Opportunities
     │      │               │
     ▼      ▼               ▼
 Career   Guidance       Jobs/
Options    & Help      Internships
     │
     ▼
  Roadmap
     │
     ▼
 Skill Development
     │
     ▼
 Career Growth
```

---

## 🌟 Why CareerPilot?

CareerPilot focuses on making career planning **simple, accessible, and structured** for students.

Instead of searching across multiple platforms, students can use one platform to:

**Explore → Learn → Plan → Discover Opportunities → Grow**

---

## 🎯 Target Users

CareerPilot is primarily designed for:

* College students
* Freshers
* Students exploring different career paths
* Students looking for internships
* Students planning their skill development journey

---

## 🚀 Future Scope

CareerPilot can be further enhanced with:

* Personalized career recommendations
* Resume analysis
* Skill-gap analysis
* AI-based career matching
* Personalized learning plans
* Real-time job and internship APIs
* Progress tracking
* Resume builder
* Interview preparation
* Skill assessment tests
* Notifications for relevant opportunities

---

## 🏆 Hackathon Project

**Project:** CareerPilot
**Hackathon:** HackDevengers 1.0
**Category:** Web Development / AI-powered Career Guidance

CareerPilot was developed with the goal of creating a practical solution to a common problem faced by students: **choosing and planning their career path.**

---

## 👩‍💻 Team

**Team CareerPilot**

Built with ❤️ for HackDevengers 1.0.

---

## 📌 Repository

GitHub:

https://github.com/Pratiksha0208/careerpilot

---

## 📄 License

This project is developed for educational and hackathon purposes.
