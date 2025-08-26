import React, { useState } from "react";
import {
  Navbar,
  Nav,
  NavDropdown,
  Form,
  FormControl,
  Button,
  Container,
} from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

const AdvancedNavbar = ({ theme = "dark", toggleTheme }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const userData = localStorage.getItem("userData");
  const user = userData ? JSON.parse(userData) : null;

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/searched?query=${searchTerm}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userData");
    navigate("/login");
  };

  return (
    <Navbar expand="lg" bg={theme} variant={theme} className="shadow px-3 py-2">
      <Container fluid>
        <Navbar.Brand as={Link} to="/">
          <img
            src="/images/logo_2.png"
            alt="Logo"
            style={{ height: "50px" }}
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            {user && (
              <>
                <Nav.Link as={Link} to="/profile">Profile</Nav.Link>
                <Nav.Link as={Link} to="/bookinghistory">Bookings</Nav.Link>
                <Nav.Link as={Link} to="/tryon">Try On</Nav.Link> {/* 👈 Added Try-On Link */}
              </>
            )}
            <Nav.Link as={Link} to="/feedback">Feedback</Nav.Link>
          </Nav>

          <Form className="d-flex me-3" onSubmit={handleSearch}>
            <FormControl
              type="search"
              placeholder="Search cheaks..."
              className="me-2"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button variant="outline-light" type="submit">🔍</Button>
          </Form>

          <Button
            variant="outline-warning"
            className="me-3"
            onClick={() => window.open("http://127.0.0.1:8000/admin/", "_blank")}
          >
            Admin Panel
          </Button>

          <Nav>
            <NavDropdown
              title={
                <img
                  src={user?.avatar || "/images/user_logo.png"}
                  alt="User"
                  className="rounded-circle"
                  style={{
                    width: "40px",
                    height: "40px",
                    objectFit: "cover",
                  }}
                />
              }
              id="profile-dropdown"
              align="end"
            >
              {!user ? (
                <>
                  <NavDropdown.Item as={Link} to="/login">
                    <i className="fa-solid fa-lock fa-sm"></i> Login
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/register">
                    <i className="fa-solid fa-user-plus fa-sm"></i> Signup
                  </NavDropdown.Item>
                </>
              ) : (
                <>
                  <NavDropdown.Item as={Link} to="/profile">
                    <i className="fa-solid fa-user fa-sm"></i> My Profile
                  </NavDropdown.Item>
                  <NavDropdown.Item onClick={handleLogout}>
                    <i className="fa-solid fa-arrow-right-from-bracket fa-sm"></i> Logout
                  </NavDropdown.Item>
                </>
              )}
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AdvancedNavbar;
