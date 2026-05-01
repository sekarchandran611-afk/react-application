import { Link } from "react-router-dom";

function Layout({ children }) {
  return (
    <div>

      {/* NAVBAR */}
      <nav style={{ background: "#007bff", padding: "10px" }}>
        <Link to="/" style={{ color: "white", margin: "10px" }}>Home</Link>
        <Link to="/register" style={{ color: "white", margin: "10px" }}>Register</Link>
        <Link to="/about" style={{ color: "white", margin: "10px" }}>About</Link>
      </nav>

      {/* PAGE CONTENT */}
      <div style={{ padding: "20px" }}>
        {children}
      </div>

    </div>
  );
}

export default Layout;