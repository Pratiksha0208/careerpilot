import { Link } from "react-router-dom";
import {
  ArrowRight,
  Target,
  Briefcase,
  TrendingUp
} from "lucide-react";
import "./Pages.css";

function Home() {
  return (
    <div className="home-page">

      {/* HERO */}

      <section className="hero">

        <div className="hero-content">

          <span className="hero-badge">
            🎯 Smart Career Companion
          </span>

          <h1>
            Build Your Career
            <span> With Confidence.</span>
          </h1>

          <p>
            Discover opportunities, identify your skill gaps,
            and create a personalized career roadmap based
            on your skills and goals.
          </p>

          <Link
            to="/profile"
            className="primary-button"
          >
            Create My Career Profile
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>


      {/* FEATURES */}

      <section className="features">

        <div className="feature-card">

          <Target size={32} />

          <h3>
            Skill Analysis
          </h3>

          <p>
            Understand your current skills and discover
            what you need to improve.
          </p>

        </div>


        <div className="feature-card">

          <Briefcase size={32} />

          <h3>
            Opportunity Matching
          </h3>

          <p>
            Find internships and opportunities that match
            your skills and interests.
          </p>

        </div>


        <div className="feature-card">

          <TrendingUp size={32} />

          <h3>
            Career Roadmap
          </h3>

          <p>
            Follow a personalized learning path toward
            your career goal.
          </p>

        </div>

      </section>

    </div>
  );
}

export default Home;