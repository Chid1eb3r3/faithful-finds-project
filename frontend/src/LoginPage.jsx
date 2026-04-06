import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "./context/AuthContext";  // ✅ Added AuthContext

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();  // ✅ Use AuthContext login
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [hovered, setHovered] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/accounts/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // ✅ Store tokens (your existing logic)
        localStorage.setItem("access_token", data.access);
        localStorage.setItem("refresh_token", data.refresh);

        // ✅ Create user data from response & use AuthContext
        const userData = {
          id: data.user?.id || Date.now(),  // Backend user ID or fallback
          name: data.user?.name || username,  // Real name or username fallback
          email: data.user?.email || `${username}@gmail.com`,  // Real email
          username: username,
          photo: data.user?.photo || null  // Profile photo if backend provides
        };

        // ✅ Set user in AuthContext (makes it available everywhere)
        login(userData, data.access);

        // ✅ Redirect to profile (shows live user data!)
        navigate("/profile");
      } else {
        setError(data.detail || "Invalid username or password");
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back</h2>

        <form onSubmit={handleLogin}>
          <input
            style={styles.input}
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={loading}
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />

          <button
            style={{
              ...styles.button,
              transform: hovered && !loading ? "translateY(-2px)" : "translateY(0)",
              boxShadow: hovered && !loading
                ? "0 10px 28px rgba(251, 197, 49, 0.5)"
                : "0 6px 18px rgba(251, 197, 49, 0.35)",
              opacity: loading ? 0.7 : 1,
              cursor: loading ? "not-allowed" : "pointer"
            }}
            onMouseEnter={() => !loading && setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onMouseDown={(e) => !loading && (e.currentTarget.style.transform = "translateY(1px)")}
            onMouseUp={(e) => !loading && (e.currentTarget.style.transform = "translateY(-2px)")}
            disabled={loading}
          >
            {loading ? "Signing In..." : "Login"}
          </button>
        </form>

        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.links}>
          <Link to="/" style={styles.link}>← Back to Landing</Link>
          <Link to="/signup" style={styles.link}>Create Account</Link>
        </div>
      </div>
    </div>
  );
}

// Your existing styles (unchanged)
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url('/hero-bg.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  card: {
    background: "#fff8e1",
    padding: "3rem",
    borderRadius: "16px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 14px 35px rgba(251,197,49,0.35)",
    textAlign: "center",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "1.8rem",
    color: "#2c2c54",
  },
  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "1.2rem",
    borderRadius: "30px",
    border: "1px solid #ddd",
    fontSize: "1rem",
    outline: "none",
    boxSizing: "border-box",
  },
  button: {
    padding: "14px 42px",
    borderRadius: "30px",
    border: "none",
    background: "#fbc531",
    color: "#1e1e2f",
    fontWeight: "700",
    fontSize: "1rem",
    cursor: "pointer",
    display: "block",
    margin: "20px auto 0",
    transition: "all 0.25s ease",
    boxShadow: "0 6px 18px rgba(251, 197, 49, 0.35)",
  },
  error: {
    marginTop: "1rem",
    color: "#e74c3c",
    fontWeight: "600",
  },
  links: {
    marginTop: "30px",
    display: "flex",
    justifyContent: "space-between",
    fontWeight: "600",
  },
  link: {
    textDecoration: "none",
    color: "#1e1e2f",
    fontSize: "0.95rem",
    transition: "color 0.3s ease",
  },
};