import { useEffect, useState } from "react";
import { Bot, Send, User, Sparkles } from "lucide-react";
import "./Pages.css";

function Assistant() {
  const [profile, setProfile] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const savedProfile = localStorage.getItem("careerPilotProfile");

    if (savedProfile) {
      const userProfile = JSON.parse(savedProfile);

      setProfile(userProfile);

      setMessages([
        {
          sender: "ai",
          text: `Hi ${userProfile.name}! 👋 I'm CareerPilot. I can help you plan your journey toward ${userProfile.careerGoal}. Ask me anything about skills, projects, internships, resumes, interviews, or career planning.`
        }
      ]);
    }
  }, []);

  const handleSend = async () => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || !profile) return;

    const userMessage = {
      sender: "user",
      text: trimmedMessage
    };

    setMessages((previous) => [
      ...previous,
      userMessage
    ]);

    setMessage("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/assistant",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            message: trimmedMessage,
            profile: profile
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "AI request failed"
        );
      }

      const aiMessage = {
        sender: "ai",
        text: data.reply
      };

      setMessages((previous) => [
        ...previous,
        aiMessage
      ]);

    } catch (error) {
      console.error("Assistant error:", error);

      setMessages((previous) => [
        ...previous,
        {
          sender: "ai",
          text: "Sorry, I couldn't connect to the AI assistant right now. Please make sure the CareerPilot backend is running."
        }
      ]);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleSend();
    }
  };

  if (!profile) {
    return (
      <div className="assistant-page">
        <div className="no-results">
          <h2>Create your profile first</h2>

          <p>
            CareerPilot needs your career goal and skills
            to personalize the assistant.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="assistant-page">

      <div className="assistant-container">

        <div className="assistant-header">

          <span className="hero-badge">
            <Sparkles size={15} />
            CareerPilot AI Assistant
          </span>

          <h1>Your Personal Career Guide 🤖</h1>

          <p>
            Get personalized guidance based on your
            career goal and current skills.
          </p>

        </div>

        <div className="assistant-card">

          <div className="assistant-profile">

            <div className="assistant-avatar">
              <Bot size={25} />
            </div>

            <div>
              <strong>
                CareerPilot Assistant
              </strong>

              <span>
                Goal: {profile.careerGoal}
              </span>
            </div>

          </div>

          <div className="chat-area">

            {messages.map((chatMessage, index) => (

              <div
                key={index}
                className={
                  chatMessage.sender === "user"
                    ? "chat-message user-message"
                    : "chat-message ai-message"
                }
              >

                <div className="message-icon">

                  {chatMessage.sender === "user" ? (
                    <User size={17} />
                  ) : (
                    <Bot size={17} />
                  )}

                </div>

                <div className="message-text">
                  {chatMessage.text}
                </div>

              </div>

            ))}

          </div>

          <div className="suggestion-buttons">

            <button
              onClick={() =>
                setMessage("What should I learn next?")
              }
            >
              What should I learn next?
            </button>

            <button
              onClick={() =>
                setMessage("What project should I build?")
              }
            >
              What project should I build?
            </button>

            <button
              onClick={() =>
                setMessage(
                  "How can I prepare for an internship?"
                )
              }
            >
              Internship preparation
            </button>

          </div>

          <div className="assistant-input">

            <input
              type="text"
              placeholder="Ask CareerPilot anything..."
              value={message}
              onChange={(event) =>
                setMessage(event.target.value)
              }
              onKeyDown={handleKeyDown}
            />

            <button onClick={handleSend}>
              <Send size={19} />
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Assistant;