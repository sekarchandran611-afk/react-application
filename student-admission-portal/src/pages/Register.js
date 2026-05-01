import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
    gender: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/success");
  };

  return (
    <div>
      <h2>Student Registration</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <br />

        <input name="email" placeholder="Email" onChange={handleChange} required />
        <br />

        <input name="age" type="number" placeholder="Age" onChange={handleChange} />
        <br />

        <select name="course" onChange={handleChange}>
          <option>Select Course</option>
          <option>CSE</option>
          <option>IT</option>
          <option>AIDS</option>
          <option>ECE</option>
        </select>
        <br />

        <label>
          <input type="radio" name="gender" value="Male" onChange={handleChange} /> Male
        </label>

        <label>
          <input type="radio" name="gender" value="Female" onChange={handleChange} /> Female
        </label>

        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Register;