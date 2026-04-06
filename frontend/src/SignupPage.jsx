import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";



export default function SignupPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [hovered, setHovered] = useState(false);
  const [loading, setLoading] = useState(false);
  

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);  // 🔹 start loading

    try {
      const res = await fetch("http://127.0.0.1:8000/api/accounts/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("access_token", data.access);
        localStorage.setItem("refresh_token", data.refresh);
        navigate("/login");
      } else {
        setError("Invalid username or password");
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);  // 🔹 stop loading
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Your Account</h2>

        <form onSubmit={handleSignup}>
          <input
            style={styles.input}
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            style={styles.input}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            style={{
              ...styles.button,
              transform: hovered ? "translateY(-2px)" : "translateY(0)",
              boxShadow: hovered
                ? "0 10px 28px rgba(251, 197, 49, 0.5)"
                : "0 6px 18px rgba(251, 197, 49, 0.35)",
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onMouseDown={(e) => (e.currentTarget.style.transform = "translateY(1px)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
            disabled={loading}  // 🔹 disable button while loading
          >
            {loading ? "Please wait..." : "Sign Up"}  
          </button>
        </form>

        {error && <p style={styles.error}>{error}</p>}

        {/* 🔗 Links */}
        <div style={styles.links}>
          <Link to="/" style={styles.link}>← Back to Landing</Link>
          <Link to="/login" style={styles.link}>Already have an account?</Link>
        </div>
      </div>
    </div>
  );
}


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
    color: "red",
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
  linkHover: {
    color: "#fbc531",
  },
};
