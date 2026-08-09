import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, User, GraduationCap, Target } from "lucide-react";
import "./Pages.css";

function Profile() {
  const navigate = useNavigate();

 const [formData, setFormData] = useState(() => {
  const savedProfile = localStorage.getItem("careerPilotProfile");

  if (savedProfile) {
    return JSON.parse(savedProfile);
  }

  return {
    name: "",
    education: "",
    branch: "",
    year: "",
    careerGoal: "",
    skills: []
  };
});

  const skillsList = [
    "Python",
    "Java",
    "JavaScript",
    "React",
    "SQL",
    "Machine Learning",
    "Data Analysis",
    "HTML/CSS",
    "Node.js",
    "Git/GitHub"
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSkillChange = (skill) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((item) => item !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.education ||
      !formData.branch ||
      !formData.year ||
      !formData.careerGoal
    ) {
      alert("Please complete all required fields.");
      return;
    }

    localStorage.setItem(
      "careerPilotProfile",
      JSON.stringify(formData)
    );

    navigate("/dashboard");
  };

  return (
    <div className="profile-page">

      <div className="profile-container">

        <div className="profile-header">
          <span className="hero-badge">
            👤 Create Your Profile
          </span>

          <h1>Tell us about yourself</h1>

          <p>
            This information will help CareerPilot understand
            your goals and recommend suitable opportunities.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="profile-form">

          <div className="form-section">

            <div className="section-title">
              <User size={22} />
              <h2>Personal Information</h2>
            </div>

            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="form-section">

            <div className="section-title">
              <GraduationCap size={22} />
              <h2>Education</h2>
            </div>

            <div className="form-grid">

              <div className="form-group">
                <label>Education</label>

                <select
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                >
                  <option value="">Select education</option>
                  <option value="B.Tech">B.Tech</option>
                  <option value="B.E">B.E</option>
                  <option value="BCA">BCA</option>
                  <option value="MCA">MCA</option>
                  <option value="M.Tech">M.Tech</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Branch</label>

                <input
                  type="text"
                  name="branch"
                  placeholder="e.g. Computer Science"
                  value={formData.branch}
                  onChange={handleChange}
                />
              </div>

            </div>

            <div className="form-group">
              <label>Year</label>

              <select
                name="year"
                value={formData.year}
                onChange={handleChange}
              >
                <option value="">Select year</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="Graduate">Graduate</option>
              </select>
            </div>

          </div>

          <div className="form-section">

            <div className="section-title">
              <Target size={22} />
              <h2>Career Goal</h2>
            </div>

            <div className="form-group">

              <label>What career are you interested in?</label>

              <select
                name="careerGoal"
                value={formData.careerGoal}
                onChange={handleChange}
              >
                <option value="">Select career goal</option>
                <option value="Data Science">Data Science</option>
                <option value="Web Development">Web Development</option>
                <option value="AI/ML">AI / Machine Learning</option>
                <option value="Software Development">
                  Software Development
                </option>
                <option value="Cloud Computing">
                  Cloud Computing
                </option>
                <option value="Cyber Security">
                  Cyber Security
                </option>
              </select>

            </div>

          </div>

          <div className="form-section">

            <div className="section-title">
              <h2>🛠️ Your Skills</h2>
            </div>

            <p className="skill-description">
              Select the skills you currently have.
            </p>

            <div className="skills-grid">

              {skillsList.map((skill) => (
                <label
                  key={skill}
                  className={`skill-option ${
                    formData.skills.includes(skill)
                      ? "selected"
                      : ""
                  }`}
                >

                  <input
                    type="checkbox"
                    checked={formData.skills.includes(skill)}
                    onChange={() => handleSkillChange(skill)}
                  />

                  <span>{skill}</span>

                </label>
              ))}

            </div>

          </div>

          <button type="submit" className="primary-button submit-button">
            Generate My Career Plan
            <ArrowRight size={18} />
          </button>

        </form>

      </div>

    </div>
  );
}

export default Profile;