import { useEffect, useState } from "react";
import {
  CheckCircle,
  BookOpen,
  Code,
  Briefcase,
  ArrowRight
} from "lucide-react";
import "./Pages.css";

function Roadmap() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem("careerPilotProfile");

    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  if (!profile) {
    return (
      <div className="roadmap-page">
        <div className="no-results">
          <h2>Profile not found</h2>
          <p>Please create your career profile first.</p>
        </div>
      </div>
    );
  }

  const career = profile.careerGoal || "Data Science";
  const skills = profile.skills || [];

  const roadmapData = {
    "Data Science": {
      title: "Data Science Career Roadmap",
      description:
        "Build strong foundations in programming, data analysis and machine learning.",
      steps: [
        {
          title: "Strengthen Python",
          icon: Code,
          skills: ["Python"],
          description:
            "Practice Python programming, functions, data structures and problem solving."
        },
        {
          title: "Learn Data Analysis",
          icon: BookOpen,
          skills: ["Data Analysis", "Pandas", "NumPy"],
          description:
            "Learn how to clean, analyze and visualize real-world datasets."
        },
        {
          title: "Master SQL",
          icon: Code,
          skills: ["SQL"],
          description:
            "Practice queries, joins, grouping, subqueries and database concepts."
        },
        {
          title: "Learn Machine Learning",
          icon: BookOpen,
          skills: ["Machine Learning"],
          description:
            "Study regression, classification, clustering and model evaluation."
        },
        {
          title: "Build Projects",
          icon: Briefcase,
          skills: ["Projects", "Git/GitHub"],
          description:
            "Build 2–3 practical projects and publish them on GitHub."
        }
      ]
    },

    "Web Development": {
      title: "Web Development Roadmap",
      description:
        "Learn frontend and backend technologies and build complete web applications.",
      steps: [
        {
          title: "Master HTML & CSS",
          icon: Code,
          skills: ["HTML/CSS"],
          description:
            "Build responsive and accessible web pages."
        },
        {
          title: "Learn JavaScript",
          icon: Code,
          skills: ["JavaScript"],
          description:
            "Understand DOM, events, APIs, asynchronous JavaScript and ES6."
        },
        {
          title: "Learn React",
          icon: BookOpen,
          skills: ["React"],
          description:
            "Build component-based interactive applications."
        },
        {
          title: "Learn Backend Development",
          icon: Code,
          skills: ["Node.js"],
          description:
            "Learn APIs, Express, databases and authentication."
        },
        {
          title: "Build Full-Stack Projects",
          icon: Briefcase,
          skills: ["Git/GitHub"],
          description:
            "Build and deploy complete applications."
        }
      ]
    },

    "AI/ML": {
      title: "AI/ML Career Roadmap",
      description:
        "Develop the programming, mathematics and machine learning skills needed for AI roles.",
      steps: [
        {
          title: "Python Foundations",
          icon: Code,
          skills: ["Python"],
          description:
            "Strengthen Python programming and problem-solving."
        },
        {
          title: "Data & Mathematics",
          icon: BookOpen,
          skills: ["Data Analysis", "SQL"],
          description:
            "Learn data preprocessing, statistics and essential mathematics."
        },
        {
          title: "Machine Learning",
          icon: BookOpen,
          skills: ["Machine Learning"],
          description:
            "Learn supervised and unsupervised learning algorithms."
        },
        {
          title: "Build ML Projects",
          icon: Briefcase,
          skills: ["Projects"],
          description:
            "Create practical ML projects using real datasets."
        },
        {
          title: "Deploy Models",
          icon: ArrowRight,
          skills: ["Git/GitHub"],
          description:
            "Learn how to deploy and present machine learning applications."
        }
      ]
    }
  };

  const selectedRoadmap =
    roadmapData[career] || roadmapData["Data Science"];

  return (
    <div className="roadmap-page">

      <div className="roadmap-container">

        <div className="roadmap-header">

          <span className="hero-badge">
            🗺️ Personalized Career Roadmap
          </span>

          <h1>{selectedRoadmap.title}</h1>

          <p>{selectedRoadmap.description}</p>

          <div className="roadmap-user">
            Prepared for <strong>{profile.name}</strong>
          </div>

        </div>

        <div className="roadmap">

          {selectedRoadmap.steps.map((step, index) => {

            const Icon = step.icon;

            const completed =
              step.skills.length > 0 &&
              step.skills.some((skill) =>
                skills.includes(skill)
              );

            return (
              <div className="roadmap-step" key={step.title}>

                <div className="roadmap-number">
                  {completed ? (
                    <CheckCircle size={22} />
                  ) : (
                    index + 1
                  )}
                </div>

                <div className="roadmap-content">

                  <div className="roadmap-title">

                    <Icon size={21} />

                    <h2>{step.title}</h2>

                    {completed && (
                      <span className="completed-badge">
                        Started
                      </span>
                    )}

                  </div>

                  <p>{step.description}</p>

                  <div className="roadmap-skills">

                    {step.skills.map((skill) => (
                      <span
                        key={skill}
                        className={
                          skills.includes(skill)
                            ? "roadmap-skill completed"
                            : "roadmap-skill"
                        }
                      >
                        {skills.includes(skill) ? "✓ " : ""}
                        {skill}
                      </span>
                    ))}

                  </div>

                </div>

              </div>
            );
          })}

        </div>

        <div className="roadmap-footer">

          <h2>🚀 Your next step</h2>

          <p>
            Start with the skills marked as incomplete and
            build a practical project after each major stage.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Roadmap;