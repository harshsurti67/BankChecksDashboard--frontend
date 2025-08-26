import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { Container, Form, Button, Card, Alert, Modal } from "react-bootstrap";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errorMessage, setErrorMessage] = useState("");
  const [showWelcome, setShowWelcome] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/login/", form, {
        headers: { "Content-Type": "application/json" },
      });

      // Save token to localStorage
      localStorage.setItem("access_token", res.data.token);

      setShowWelcome(true);
      setTimeout(() => {
        setShowWelcome(false);
        navigate("/dashboard");
      }, 3000);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.detail || "Invalid email or password."
      );
    }
  };

  return (
    <>
      {/* Welcome Modal */}
      <Modal
        show={showWelcome}
        centered
        backdrop="static"
        keyboard={false}
        contentClassName="welcome-modal-content"
      >
        <Modal.Body
          style={{
            backgroundColor: "#111",
            color: "#FFD700",
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "5rem",
            borderRadius: 0,
            textAlign: "center",
            animation: "fadeInPop 1s ease-in-out",
            zIndex: 1050,
          }}
        >
          <div style={{ fontSize: "6rem", fontWeight: "bold" }}>
            🎉 Welcome to <span style={{ color: "#00BFFF" }}>CineView</span>!
          </div>
          <div style={{ fontSize: "4rem", marginTop: "2rem" }}>✨🎆🎇</div>
        </Modal.Body>
      </Modal>

      {/* Login Form */}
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
              <h2 className="text-center mb-4">Login</h2>
              {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
              <Form onSubmit={handleLogin}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    placeholder="Enter your password"
                  />
                </Form.Group>
                <Button variant="primary" type="submit" className="w-100">
                  Login 🚀
                </Button>
              </Form>
              <div className="mt-3 text-center">
                <p>
                  Don't have an account?{" "}
                  <Link to="/register" className="text-light fw-bold">
                    Sign Up
                  </Link>
                </p>
              </div>
            </Card.Body>
          </Card>
        </Container>
      </div>

      {/* Animation */}
      <style>
        {`
          @keyframes fadeInPop {
            0% { opacity: 0; transform: scale(0.6); }
            50% { opacity: 1; transform: scale(1.1); }
            100% { opacity: 1; transform: scale(1); }
          }
        `}
      </style>
    </>
  );
};

export default Login;
