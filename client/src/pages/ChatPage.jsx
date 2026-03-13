import { Link, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import "../styles/styles.css";

export default function ChatPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [sessionId] = useState(() => {
    let savedSession = localStorage.getItem("chatSessionId");
    if (!savedSession) {
      savedSession = "session-" + Date.now();
      localStorage.setItem("chatSessionId", savedSession);
    }
    return savedSession;
  });

  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! How can I help you today?", nextAction: null },
  ]);
  const [userInput, setUserInput] = useState("");
  const chatBoxRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages]);

  const needsLogin = (message) => {
    const text = message.toLowerCase();
    const protectedKeywords = [
      "my account", "account number", "billing", "balance", "due date",
      "my plan", "my subscription", "my service", "my profile",
      "personal info", "account status", "registered email", "registered mobile"
    ];
    return protectedKeywords.some((keyword) => text.includes(keyword));
  };

  const sendMessage = async () => {
    if (!userInput.trim()) return;

    const currentInput = userInput;
    setMessages((prev) => [...prev, { sender: "user", text: currentInput }]);
    setUserInput("");

    if (needsLogin(currentInput) && !token) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "You can ask general support questions without logging in. For account-specific information, please sign in first.",
          nextAction: "login",
        },
      ]);
      return;
    }

    try {
      const headers = { "Content-Type": "application/json" };
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers,
        body: JSON.stringify({ message: currentInput, sessionId }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: data.reply, nextAction: data.nextAction },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "There was an error contacting the server.", nextAction: "none" },
      ]);
      console.error("Error sending message:", error);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  const handleNextAction = (action) => {
    if (action === "outage") navigate("/outage");
    else if (action === "router") navigate("/router");
    else if (action === "login") navigate("/login");
    else if (action === "signup") navigate("/signup");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/chat");
    window.location.reload();
  };

  return (
    <>
      {/* ================= Header / Navbar with Icons ================= */}
      <header>
        <div className="navbar">
          <div className="logo">
            <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="PLDT Logo" width="50" height="50"/>
            <span>PLDT Smart Support</span>
          </div>

          <nav>
            <Link
              to="/"
              className="nav-link"
              onMouseEnter={e => e.currentTarget.querySelector("img").src = `${import.meta.env.BASE_URL}images/home.png`}
              onMouseLeave={e => e.currentTarget.querySelector("img").src = `${import.meta.env.BASE_URL}images/home white.png`}
            >
              <img src={`${import.meta.env.BASE_URL}images/home white.png`} alt="Home" className="nav-icon"/>
              <span>Home</span>
            </Link>

            <Link
              to="/chat"
              className="nav-link"
              onMouseEnter={e => e.currentTarget.querySelector("img").src = `${import.meta.env.BASE_URL}images/chat.png`}
              onMouseLeave={e => e.currentTarget.querySelector("img").src = `${import.meta.env.BASE_URL}images/chat white.png`}
            >
              <img src={`${import.meta.env.BASE_URL}images/chat white.png`} alt="Chat" className="nav-icon"/>
              <span>Chat Support</span>
            </Link>

            <Link
              to="/outage"
              className="nav-link"
              onMouseEnter={e => e.currentTarget.querySelector("img").src = `${import.meta.env.BASE_URL}images/map.png`}
              onMouseLeave={e => e.currentTarget.querySelector("img").src = `${import.meta.env.BASE_URL}images/map white.png`}
            >
              <img src={`${import.meta.env.BASE_URL}images/map white.png`} alt="Outage Map" className="nav-icon"/>
              <span>Outage Map</span>
            </Link>

            <Link
              to="/router"
              className="nav-link"
              onMouseEnter={e => e.currentTarget.querySelector("img").src = `${import.meta.env.BASE_URL}images/router.png`}
              onMouseLeave={e => e.currentTarget.querySelector("img").src = `${import.meta.env.BASE_URL}images/router white.png`}
            >
              <img src={`${import.meta.env.BASE_URL}images/router white.png`} alt="Router Setup" className="nav-icon"/>
              <span>Router Setup</span>
            </Link>

            {/* Auth Links */}
            {!token ? (
              <>
                <Link
                  to="/login"
                  className="nav-link auth"
                  onMouseEnter={e => e.currentTarget.querySelector("img").src = `${import.meta.env.BASE_URL}images/login.png`}
                  onMouseLeave={e => e.currentTarget.querySelector("img").src = `${import.meta.env.BASE_URL}images/login white.png`}
                >
                  <img src={`${import.meta.env.BASE_URL}images/login white.png`} alt="Sign In" className="nav-icon"/>
                  <span>Sign In</span>
                </Link>
                <Link to="/signup" className="nav-link auth">
                  <span>Register</span>
                </Link>
              </>
            ) : (
              <>
                <span className="welcome-user">Welcome, {user?.firstName || user?.username || "User"}</span>
                <button className="auth" onClick={handleLogout}>Logout</button>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* ================= Chat Section with Background ================= */}
      <section
        className="chat-bg"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${import.meta.env.BASE_URL}images/chat-bg.jpg)`,
        }}
      >
        <div className="chat-overlay">
          <h1>PLDT Virtual Assistant</h1>
          <p className="chat-subtitle">
            Ask general questions anytime. Login is only needed for account-specific concerns.
          </p>

          <div className="chat-box" ref={chatBoxRef}>
            {messages.map((msg, index) => (
              <div key={index} className={msg.sender === "bot" ? "bot-message" : "user-message"}>
                <p>{msg.text}</p>
                {msg.sender === "bot" && ["outage", "router", "login", "signup"].includes(msg.nextAction) && (
                  <div style={{ marginTop: "10px" }}>
                    <button className="action-button" onClick={() => handleNextAction(msg.nextAction)}>
                      {msg.nextAction === "outage" && "Open Outage Map"}
                      {msg.nextAction === "router" && "Open Router Setup"}
                      {msg.nextAction === "login" && "Go to Login"}
                      {msg.nextAction === "signup" && "Create Account"}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="chat-input">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      </section>
    </>
  );
}