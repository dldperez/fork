import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/styles.css";

export default function RouterPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [currentNode, setCurrentNode] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/router")
      .then((res) => res.json())
      .then((data) => {
        setCurrentNode(data);
        setHistory([data]);
      })
      .catch((error) => console.error("Error fetching router guide:", error));
  }, []);

  const handleOptionClick = async (nextId) => {
    try {
      const res = await fetch("http://localhost:5000/api/router/decision", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nextId }),
      });
      const data = await res.json();
      setCurrentNode(data);
      setHistory((prev) => [...prev, data]);
    } catch (error) {
      console.error("Error loading next router step:", error);
    }
  };

  const handleBack = () => {
    if (history.length <= 1) return;
    const updatedHistory = history.slice(0, -1);
    const previousNode = updatedHistory[updatedHistory.length - 1];
    setHistory(updatedHistory);
    setCurrentNode(previousNode);
  };

  const handleRestart = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/router");
      const data = await res.json();
      setCurrentNode(data);
      setHistory([data]);
    } catch (error) {
      console.error("Error restarting guide:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/router");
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
            <Link
              to="/"
              className="nav-link"
              onMouseEnter={(e) => {
                const img = e.currentTarget.querySelector("img");
                img.src = `${import.meta.env.BASE_URL}images/home.png`;
              }}
              onMouseLeave={(e) => {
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
              onMouseEnter={(e) => {
                const img = e.currentTarget.querySelector("img");
                img.src = `${import.meta.env.BASE_URL}images/chat.png`;
              }}
              onMouseLeave={(e) => {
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
              onMouseEnter={(e) => {
                const img = e.currentTarget.querySelector("img");
                img.src = `${import.meta.env.BASE_URL}images/map.png`;
              }}
              onMouseLeave={(e) => {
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
              onMouseEnter={(e) => {
                const img = e.currentTarget.querySelector("img");
                img.src = `${import.meta.env.BASE_URL}images/router.png`;
              }}
              onMouseLeave={(e) => {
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

            {!token ? (
              <Link
                to="/login"
                className="nav-link auth"
                onMouseEnter={(e) => {
                  const img = e.currentTarget.querySelector("img");
                  img.src = `${import.meta.env.BASE_URL}images/login.png`;
                }}
                onMouseLeave={(e) => {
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
            ) : null}
          </nav>
        </div>
      </header>

      <div
        className="router-page-bg"
        style={{
          backgroundImage: `linear-gradient(rgba(245, 245, 245, 0.88), rgba(245, 245, 245, 0.88)), url(${import.meta.env.BASE_URL}images/router-bg.jpg)`,
        }}
      >
        <div className="router-page-overlay">
          <section className="router-section">
            <h1>Cisco Router Configuration & Troubleshooting</h1>

            <div className="router-card">
              {!currentNode ? (
                <p>Loading guide...</p>
              ) : (
                <>
                  <h2>{currentNode.title}</h2>
                  <p>{currentNode.text}</p>

                  {currentNode.commands && (
                    <div className="command-block">
                      <h3>CLI Commands</h3>
                      <pre>
                        <code>{currentNode.commands.join("\n")}</code>
                      </pre>
                    </div>
                  )}

                  {currentNode.notes && (
                    <div className="router-notes">
                      <h3>Notes</h3>
                      <ul>
                        {currentNode.notes.map((note, index) => (
                          <li key={index}>{note}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {currentNode.type === "question" && currentNode.options && (
                    <div className="decision-options">
                      {currentNode.options.map((option, index) => (
                        <button
                          key={index}
                          className="choice-button"
                          onClick={() => handleOptionClick(option.next)}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="router-button-row">
                    <button
                      className="choice-button secondary-choice"
                      onClick={handleBack}
                      disabled={history.length <= 1}
                    >
                      Back
                    </button>

                    <button className="choice-button" onClick={handleRestart}>
                      Start Again
                    </button>
                  </div>
                </>
              )}
            </div>

            <div className="router-history">
              <h3>Guide Progress</h3>
              {history.map((step, index) => (
                <div key={index} className="history-item">
                  <strong>{step.title}</strong>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}