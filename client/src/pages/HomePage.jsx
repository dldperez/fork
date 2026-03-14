import { Link, useNavigate } from "react-router-dom";
import "../styles/styles.css";

export default function HomePage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
    window.location.reload();
  };

  return (
    <>
      <header>
        <div className="navbar">
          <div className="logo">
            <img
              src={`${import.meta.env.BASE_URL}images/logo.png`}
              alt="PLDT Logo"
              width="50"
              height="50"
            />
            <span>PLDT Smart Support</span>
          </div>

          <nav>
            {/* Nav links */}
            <Link
              to="/"
              className="nav-link"
              onMouseEnter={e => {
                const img = e.currentTarget.querySelector("img");
                img.src = `${import.meta.env.BASE_URL}images/home.png`;
              }}
              onMouseLeave={e => {
                const img = e.currentTarget.querySelector("img");
                img.src = `${import.meta.env.BASE_URL}images/home white.png`;
              }}
            >
              <img
                src={`${import.meta.env.BASE_URL}images/home white.png`}
                alt="Home"
                className="nav-icon"
              />
              <span>Home</span>
            </Link>

            <Link
              to="/chat"
              className="nav-link"
              onMouseEnter={e => {
                const img = e.currentTarget.querySelector("img");
                img.src = `${import.meta.env.BASE_URL}images/chat.png`;
              }}
              onMouseLeave={e => {
                const img = e.currentTarget.querySelector("img");
                img.src = `${import.meta.env.BASE_URL}images/chat white.png`;
              }}
            >
              <img
                src={`${import.meta.env.BASE_URL}images/chat white.png`}
                alt="Chat"
                className="nav-icon"
              />
              <span>Chat Support</span>
            </Link>

            <Link
              to="/outage"
              className="nav-link"
              onMouseEnter={e => {
                const img = e.currentTarget.querySelector("img");
                img.src = `${import.meta.env.BASE_URL}images/map.png`;
              }}
              onMouseLeave={e => {
                const img = e.currentTarget.querySelector("img");
                img.src = `${import.meta.env.BASE_URL}images/map white.png`;
              }}
            >
              <img
                src={`${import.meta.env.BASE_URL}images/map white.png`}
                alt="Outage Map"
                className="nav-icon"
              />
              <span>Outage Map</span>
            </Link>

            <Link
              to="/router"
              className="nav-link"
              onMouseEnter={e => {
                const img = e.currentTarget.querySelector("img");
                img.src = `${import.meta.env.BASE_URL}images/router.png`;
              }}
              onMouseLeave={e => {
                const img = e.currentTarget.querySelector("img");
                img.src = `${import.meta.env.BASE_URL}images/router white.png`;
              }}
            >
              <img
                src={`${import.meta.env.BASE_URL}images/router white.png`}
                alt="Router Setup"
                className="nav-icon"
              />
              <span>Router Setup</span>
            </Link>

            {/* Auth */}
            {!token ? (
              <>
                <Link
                  to="/login"
                  className="nav-link auth"
                  onMouseEnter={e => {
                    const img = e.currentTarget.querySelector("img");
                    img.src = `${import.meta.env.BASE_URL}images/login.png`;
                  }}
                  onMouseLeave={e => {
                    const img = e.currentTarget.querySelector("img");
                    img.src = `${import.meta.env.BASE_URL}images/login white.png`;
                  }}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}images/login white.png`}
                    alt="Sign In"
                    className="nav-icon"
                  />
                  <span>Sign In</span>
                </Link>
                <Link to="/signup" className="nav-link auth">
                  <span>Register</span>
                </Link>
              </>
            ) : (
              <>
                <span className="welcome-user">
                  Welcome, {user?.firstName || user?.username || "User"}
                </span>
                <button className="auth" onClick={handleLogout}>
                  Logout
                </button>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Hero + Features on Background */}
      <section
        className="home-pg-bg"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${import.meta.env.BASE_URL}images/homes-bg.jpg)`,
        }}
      >
        <div className="home-page-overlay">
          {/* Hero Content */}
          <div className="hero-content">
            <h1>PLDT Smart Support System</h1>
            <p>
              Ask general questions anytime, check outage updates, and access router setup guidance. Login is only needed for account-specific concerns.
            </p>
            <div className="hero-actions">
              <Link to="/chat" className="btn-signup">
                Start Chatting
              </Link>
            </div>
          </div>

          {/* Features on top of background */}
          <section className="features">
           <Link to="/chat" className="feature-box-link">
  <div className="feature-box chatbot-box">

    <img
      src={`${import.meta.env.BASE_URL}images/chats.gif`}
      alt="Chatbot Animation"
      className="chatbot-gif"
    />

    <div className="chatbot-text">
      <h2>AI-Powered Chatbot</h2>
      <p>
        Ask support questions anytime. General assistance is available even without login.
      </p>
    </div>

  </div>
</Link>

          <Link to="/outage" className="feature-box-link">
  <div className="feature-box outage-box">

    <img
      src={`${import.meta.env.BASE_URL}images/map.gif`}
      alt="Outage Animation"
      className="outage-gif"
    />

    <div className="outage-text">
      <h2>Real-Time Outage Map</h2>
      <p>
        View service interruption updates and affected locations in your area.
      </p>
    </div>

  </div>
</Link>

           <Link to="/router" className="feature-box-link">
  <div className="feature-box router-box">

    <img
      src={`${import.meta.env.BASE_URL}images/gears.gif`}
      alt="Router Animation"
      className="router-gif"
    />

    <div className="router-text">
      <h2>Router Setup Guide</h2>
      <p>
        Follow step-by-step instructions for router troubleshooting and Wi-Fi setup.
      </p>
    </div>

  </div>
</Link>

          </section>
        </div>
      </section>
    </>
  );
}