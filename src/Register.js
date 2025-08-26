import React, { useState } from "react";
import axios from "axios"; // ✅ Direct axios (no utils file)
import { useNavigate } from "react-router-dom";
import { Container, Form, Button, Card, Alert } from "react-bootstrap";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    user_email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Email validation
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Password validation (8 chars, upper, lower, number, special char)
  const validatePassword = (password) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);

  // Submit form
  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const { name, user_email, password } = form;

    // validations
    if (name.length < 3) {
      setError("⚠️ Name must be at least 3 characters.");
      return;
    }
    if (!validateEmail(user_email)) {
      setError("⚠️ Invalid email format.");
      return;
    }
    if (!validatePassword(password)) {
      setError(
        "⚠️ Password must be at least 8 characters long and include uppercase, lowercase, number, and special character."
      );
      return;
    }

    try {
      // ✅ Direct axios call to Django API
      await axios.post("http://127.0.0.1:8000/api/signup/", form);

      setMessage("🎉 Registration successful!");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(
        "❌ Registration failed: " +
          (err.response?.data?.detail ||
            err.response?.data?.msg ||
            err.message)
      );
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-dark text-light">
      <Container className="d-flex justify-content-center">
        <Card
          className="p-4 shadow-lg rounded-lg"
          style={{
            width: "25rem",
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(10px)",
          }}
        >
          <Card.Body>
            <h2 className="text-center mb-4">Register</h2>

            {error && <Alert variant="danger">{error}</Alert>}
            {message && <Alert variant="success">{message}</Alert>}

            <Form onSubmit={handleRegister}>
              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="user_email"
                  placeholder="Enter your email"
                  value={form.user_email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Create a strong password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Button variant="primary" type="submit" className="w-100">
                Create Account 🚀
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default Register;
