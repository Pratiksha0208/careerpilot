import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  Map,
  Bot,
  User
} from "lucide-react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="navbar-logo">
        🚀 CareerPilot
      </div>

      <div className="navbar-links">

        <NavLink to="/dashboard">
          <LayoutDashboard size={17} />
          Dashboard
        </NavLink>

        <NavLink to="/opportunities">
          <Briefcase size={17} />
          Opportunities
        </NavLink>

        <NavLink to="/roadmap">
          <Map size={17} />
          Roadmap
        </NavLink>

        <NavLink to="/assistant">
          <Bot size={17} />
          AI Assistant
        </NavLink>

        <NavLink to="/profile">
          <User size={17} />
          Profile
        </NavLink>

      </div>

    </nav>
  );
}

export default Navbar;