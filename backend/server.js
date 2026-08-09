require("dotenv").config();

const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const { GoogleGenAI } = require("@google/genai");

const app = express();
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Create database
const db = new sqlite3.Database("./careerpilot.db", (err) => {
  if (err) {
    console.error("Database connection failed:", err.message);
  } else {
    console.log("Connected to SQLite database.");
  }
});

// Create opportunities table
db.run(`
  CREATE TABLE IF NOT EXISTS opportunities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    organization TEXT NOT NULL,
    type TEXT NOT NULL,
    location TEXT NOT NULL,
    duration TEXT NOT NULL,
    skills TEXT NOT NULL,
    description TEXT NOT NULL
  )
`, (err) => {
  if (err) {
    console.error("Table creation failed:", err.message);
  } else {
    console.log("Opportunities table ready.");
  }
});

// Test API
app.get("/", (req, res) => {
  res.json({
    message: "CareerPilot API is running 🚀"
  });
});

// Insert sample opportunities
const sampleOpportunities = [
  {
    title: "Data Science Internship",
    organization: "TechStart",
    type: "Internship",
    location: "Remote",
    duration: "3 Months",
    skills: ["Python", "SQL", "Data Analysis"],
    description:
      "Work on real-world datasets and build data-driven solutions."
  },
  {
    title: "Frontend Developer Internship",
    organization: "WebWorks",
    type: "Internship",
    location: "Remote",
    duration: "2 Months",
    skills: ["HTML/CSS", "JavaScript", "React"],
    description:
      "Build responsive web applications using modern frontend technologies."
  },
  {
    title: "AI/ML Beginner Program",
    organization: "AI Labs",
    type: "Program",
    location: "Online",
    duration: "6 Weeks",
    skills: ["Python", "Machine Learning", "Data Analysis"],
    description:
      "Learn machine learning fundamentals through practical projects."
  },
  {
    title: "Python Developer Internship",
    organization: "CodeWorks",
    type: "Internship",
    location: "Pune",
    duration: "3 Months",
    skills: ["Python", "SQL", "Git/GitHub"],
    description:
      "Develop backend applications and automation solutions using Python."
  },
  {
    title: "Cloud Computing Workshop",
    organization: "Cloud Academy",
    type: "Workshop",
    location: "Online",
    duration: "2 Days",
    skills: ["Python", "Git/GitHub", "Node.js"],
    description:
      "Explore cloud fundamentals, deployment and modern cloud services."
  }
];

db.get(
  "SELECT COUNT(*) AS count FROM opportunities",
  [],
  (err, row) => {
    if (err) {
      console.error(err.message);
      return;
    }

    if (row.count === 0) {
      const query = `
        INSERT INTO opportunities
        (title, organization, type, location, duration, skills, description)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;

      sampleOpportunities.forEach((opportunity) => {
        db.run(
          query,
          [
            opportunity.title,
            opportunity.organization,
            opportunity.type,
            opportunity.location,
            opportunity.duration,
            JSON.stringify(opportunity.skills),
            opportunity.description
          ],
          (err) => {
            if (err) {
              console.error("Insert failed:", err.message);
            }
          }
        );
      });

      console.log("Sample opportunities added.");
    }
  }
);
// Get all opportunities
app.get("/api/opportunities", (req, res) => {

  db.all(
    "SELECT * FROM opportunities",
    [],
    (err, rows) => {

      if (err) {
        return res.status(500).json({
          error: err.message
        });
      }

      const formattedRows = rows.map((row) => ({
        ...row,
        skills: JSON.parse(row.skills)
      }));

      res.json(formattedRows);
    }
  );
});

// Add opportunity
app.post("/api/opportunities", (req, res) => {

  const {
    title,
    organization,
    type,
    location,
    duration,
    skills,
    description
  } = req.body;

  if (
    !title ||
    !organization ||
    !type ||
    !location ||
    !duration ||
    !skills ||
    !description
  ) {
    return res.status(400).json({
      error: "All fields are required."
    });
  }

  const query = `
    INSERT INTO opportunities
    (title, organization, type, location, duration, skills, description)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    query,
    [
      title,
      organization,
      type,
      location,
      duration,
      JSON.stringify(skills),
      description
    ],
    function (err) {

      if (err) {
        return res.status(500).json({
          error: err.message
        });
      }

      res.status(201).json({
        message: "Opportunity created successfully.",
        id: this.lastID
      });

    }
  );
});

app.post("/api/assistant", async (req, res) => {
  try {
    const { message, profile } = req.body;

    if (!message) {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    const name = profile?.name || "Student";
    const careerGoal = profile?.careerGoal || "Data Science";
    const skills = profile?.skills || [];

    const prompt = `
You are CareerPilot, a friendly career guidance assistant.

Student:
Name: ${name}
Career Goal: ${careerGoal}
Current Skills: ${skills.join(", ") || "No skills selected"}

Student Question:
${message}

Give a helpful and practical answer personalized to this student's
career goal and current skills.

You can help with:
- Career planning
- Skills to learn
- Learning roadmaps
- Projects
- Internships
- Resume improvement
- Interview preparation
- Programming and technology learning

Keep the answer clear and easy for a college student to understand.
Do not invent personal information about the student.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt
    });

    res.json({
      reply: response.text
    });

  } catch (error) {
    console.error("Gemini API error:", error);

    res.status(500).json({
      error: "AI service is temporarily unavailable."
    });
  }
});

app.listen(PORT, () => {
  console.log(`CareerPilot backend running on http://localhost:${PORT}`);
});