import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Target,
  Briefcase,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import "./Pages.css";

function Dashboard() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem("careerPilotProfile");

    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  if (!profile) {
    return (
      <div className="dashboard-page">
        <div className="empty-dashboard">
          <h2>No profile found</h2>
          <p>Please create your career profile first.</p>

          <Link to="/profile" className="primary-button">
            Create Profile
          </Link>
        </div>
      </div>
    );
  }

  const careerRequirements = {
    "Data Science": [
      "Python",
      "SQL",
      "Machine Learning",
      "Data Analysis",
      "Git/GitHub"
    ],

    "Web Development": [
      "HTML/CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Git/GitHub"
    ],

    "AI/ML": [
      "Python",
      "Machine Learning",
      "Data Analysis",
      "SQL",
      "Git/GitHub"
    ],

    "Software Development": [
      "Java",
      "Python",
      "SQL",
      "Git/GitHub",
      "JavaScript"
    ],

    "Cloud Computing": [
      "Python",
      "Linux",
      "SQL",
      "Git/GitHub",
      "Node.js"
    ],

    "Cyber Security": [
      "Python",
      "Linux",
      "SQL",
      "Git/GitHub",
      "JavaScript"
    ]
  };

  const requiredSkills =
    careerRequirements[profile.careerGoal] ||
    careerRequirements["Data Science"];

  const userSkills = profile.skills || [];

  const matchedSkills = requiredSkills.filter((skill) =>
    userSkills.includes(skill)
  );

  const missingSkills = requiredSkills.filter(
    (skill) => !userSkills.includes(skill)
  );

  const readiness = Math.round(
    (matchedSkills.length / requiredSkills.length) * 100
  );

  const opportunities = [
    {
      title: "Data Science Internship",
      organization: "TechStart",
      skills: ["Python", "SQL", "Data Analysis"]
    },
    {
      title: "Frontend Development Internship",
      organization: "WebWorks",
      skills: ["HTML/CSS", "JavaScript", "React"]
    },
    {
      title: "AI/ML Beginner Program",
      organization: "AI Labs",
      skills: ["Python", "Machine Learning", "Data Analysis"]
    }
  ];

  const calculateMatch = (required) => {
    const matched = required.filter((skill) =>
      userSkills.includes(skill)
    );

    return Math.round((matched.length / required.length) * 100);
  };

  const recommendedOpportunities = opportunities
    .map((opportunity) => ({
      ...opportunity,
      match: calculateMatch(opportunity.skills)
    }))
    .sort((a, b) => b.match - a.match);

  return (
    <div className="dashboard-page">

      <div className="dashboard-container">

        {/* HEADER */}

        <div className="dashboard-header">

          <div>
            <span className="hero-badge">
              📊 Career Dashboard
            </span>

            <h1>
              Welcome, {profile.name} 👋
            </h1>

            <p>
              Here's your personalized career overview.
            </p>
          </div>

          <Link to="/profile" className="edit-profile">
            Edit Profile
          </Link>

        </div>

        {/* SUMMARY CARDS */}

        <div className="dashboard-cards">

          <div className="dashboard-card">
            <div className="dashboard-icon">
              <Target />
            </div>

            <div>
              <span>Career Goal</span>
              <h3>{profile.careerGoal}</h3>
            </div>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-icon">
              <TrendingUp />
            </div>

            <div>
              <span>Career Readiness</span>
              <h3>{readiness}%</h3>
            </div>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-icon">
              <Briefcase />
            </div>

            <div>
              <span>Skills Selected</span>
              <h3>{userSkills.length}</h3>
            </div>
          </div>

        </div>


        {/* AI ASSISTANT */}

        <div className="ai-assistant-card">

          <div className="ai-assistant-content">

            <div className="ai-assistant-icon">
              🤖
            </div>

            <div>
              <span className="hero-badge">
                ✨ CareerPilot AI
              </span>

              <h2>
                Need help with your career?
              </h2>

              <p>
                Ask CareerPilot anything about skills,
                projects, internships, resumes, interviews,
                or your learning roadmap.
              </p>
            </div>

          </div>

          <Link
            to="/assistant"
            className="ai-assistant-button"
          >
            Ask CareerPilot
            <ArrowRight size={18} />
          </Link>

        </div>
        {/* MAIN GRID */}

        <div className="dashboard-grid">

          {/* SKILL ANALYSIS */}

          <div className="dashboard-panel">

            <div className="panel-header">
              <div>
                <h2>Skill Analysis</h2>
                <p>
                  Skills needed for {profile.careerGoal}
                </p>
              </div>
            </div>

            <div className="progress-section">

              <div className="progress-info">
                <span>Career Readiness</span>
                <strong>{readiness}%</strong>
              </div>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${readiness}%` }}
                ></div>
              </div>

            </div>

            <div className="skill-results">

              <div>
                <h3>
                  <CheckCircle size={18} />
                  You Have
                </h3>

                {matchedSkills.length > 0 ? (
                  matchedSkills.map((skill) => (
                    <div className="skill-result" key={skill}>
                      <CheckCircle size={16} />
                      {skill}
                    </div>
                  ))
                ) : (
                  <p>No matching skills yet.</p>
                )}

              </div>

              <div>
                <h3>
                  <AlertCircle size={18} />
                  Skill Gaps
                </h3>

                {missingSkills.length > 0 ? (
                  missingSkills.map((skill) => (
                    <div className="skill-result missing" key={skill}>
                      <AlertCircle size={16} />
                      {skill}
                    </div>
                  ))
                ) : (
                  <p>Great! You have all required skills.</p>
                )}

              </div>

            </div>

          </div>

          {/* OPPORTUNITIES */}

          <div className="dashboard-panel">

            <div className="panel-header">

              <div>
                <h2>Recommended Opportunities</h2>
                <p>Based on your current skills</p>
              </div>

            </div>

            <div className="opportunity-list">

              {recommendedOpportunities.map((opportunity) => (

                <div
                  className="opportunity-item"
                  key={opportunity.title}
                >

                  <div className="opportunity-info">

                    <h3>{opportunity.title}</h3>

                    <p>{opportunity.organization}</p>

                    <div className="opportunity-skills">
                      {opportunity.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>

                  </div>

                  <div className="match-score">
                    <strong>{opportunity.match}%</strong>
                    <span>Match</span>
                  </div>

                </div>

              ))}

            </div>

            <Link
              to="/opportunities"
              className="dashboard-link"
            >
              Explore All Opportunities
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

      </div>
      {/* CAREER ACTIONS */}

<div className="career-actions">

  <Link
    to="/roadmap"
    className="career-action-card"
  >

    <div className="career-action-icon">
      🗺️
    </div>

    <div className="career-action-content">
      <h3>View Your Career Roadmap</h3>

      <p>
        Follow a personalized learning path
        based on your career goal and skill gaps.
      </p>
    </div>

    <ArrowRight size={20} />

  </Link>


  <Link
    to="/assistant"
    className="career-action-card"
  >

    <div className="career-action-icon">
      🤖
    </div>

    <div className="career-action-content">
      <h3>Ask CareerPilot AI</h3>

      <p>
        Get personalized advice about skills,
        projects, internships and your next steps.
      </p>
    </div>

    <ArrowRight size={20} />

  </Link>

</div>

    </div>
  );
}

export default Dashboard;