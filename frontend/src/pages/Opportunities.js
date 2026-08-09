import { useEffect, useState } from "react";
import { Search, MapPin, Clock, ArrowUpRight } from "lucide-react";
import "./Pages.css";

function Opportunities() {
  const [profile, setProfile] = useState(null);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");

  useEffect(() => {
    const savedProfile = localStorage.getItem("careerPilotProfile");

    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  const opportunities = [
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

  const calculateMatch = (skills) => {
    if (!profile || !profile.skills) return 0;

    const matched = skills.filter((skill) =>
      profile.skills.includes(skill)
    );

    return Math.round((matched.length / skills.length) * 100);
  };

 const filteredOpportunities = opportunities
  .map((opportunity) => ({
    ...opportunity,
    match: calculateMatch(opportunity.skills)
  }))
  .filter((opportunity) => {
    const matchesSearch =
      opportunity.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      opportunity.organization
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesType =
      type === "All" || opportunity.type === type;

    return matchesSearch && matchesType;
  })
  .sort((a, b) => b.match - a.match);

  return (
    <div className="opportunities-page">

      <div className="opportunities-container">

        <div className="opportunities-header">

          <span className="hero-badge">
            💼 Opportunity Hub
          </span>

          <h1>Find Your Next Opportunity</h1>

          <p>
            Discover internships, programs and workshops
            matched to your current skills.
          </p>

        </div>

        {/* SEARCH AND FILTER */}

        <div className="opportunity-filters">

          <div className="search-box">

            <Search size={19} />

            <input
              type="text"
              placeholder="Search opportunities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="Internship">Internships</option>
            <option value="Program">Programs</option>
            <option value="Workshop">Workshops</option>
          </select>

        </div>

        {/* OPPORTUNITY COUNT */}

        <div className="results-info">
          <strong>{filteredOpportunities.length}</strong>{" "}
          opportunities found
        </div>

        {/* OPPORTUNITY CARDS */}

        <div className="opportunities-grid">

          {filteredOpportunities.map((opportunity) => (

            <div
              className="opportunity-card-large"
              key={opportunity.title}
            >

              <div className="opportunity-card-top">

                <span className="opportunity-type">
                  {opportunity.type}
                </span>

                <div className="large-match">
                  {opportunity.match}%
                  <small>Match</small>
                </div>

              </div>

              <h2>{opportunity.title}</h2>

              <h4>{opportunity.organization}</h4>

              <p className="opportunity-description">
                {opportunity.description}
              </p>

              <div className="opportunity-meta">

                <span>
                  <MapPin size={15} />
                  {opportunity.location}
                </span>

                <span>
                  <Clock size={15} />
                  {opportunity.duration}
                </span>

              </div>

              <div className="large-opportunity-skills">

                {opportunity.skills.map((skill) => (

                  <span
                    key={skill}
                    className={
                      profile?.skills?.includes(skill)
                        ? "skill-match"
                        : ""
                    }
                  >
                    {skill}
                  </span>

                ))}

              </div>

              <button className="apply-button">
                View Opportunity
                <ArrowUpRight size={17} />
              </button>

            </div>

          ))}

        </div>

        {filteredOpportunities.length === 0 && (

          <div className="no-results">
            <h2>No opportunities found</h2>
            <p>Try changing your search or filter.</p>
          </div>

        )}

      </div>

    </div>
  );
}

export default Opportunities;