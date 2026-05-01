import { Link } from "react-router-dom";

function Success() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Registration Successful</h1>
      <Link to="/">Go to Home</Link>
    </div>
  );
}

export default Success;