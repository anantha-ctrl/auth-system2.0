import React, { useState } from "react";
import { Button, Card, Container, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import EditProfile from "./EditProfile";

const Home = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [showEditProfile, setShowEditProfile] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/signin");
  };

  // Add these handlers
  const handleEditProfileClick = () => setShowEditProfile(true);
  const handleCloseEditProfile = () => setShowEditProfile(false);

  return (
    <Container fluid className="p-4">
      <Row className="mb-4">
        <Col>
          <h2 className="text-primary">Welcome, {user?.name || "User"}</h2>
          <p className="text-muted">Your personal dashboard</p>
        </Col>
        <Col xs="auto">
          <Button variant="danger" onClick={handleLogout}>
            Logout
          </Button>
        </Col>
      </Row>

      <Row className="g-4">
        <Col md={4}>
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <Card.Title>Profile Overview</Card.Title>
              <Card.Text>
                <strong>Email:</strong> {user?.email}<br />
                <strong>Phone:</strong> {user?.phone || 'Not set'}<br />
                <strong>Bio:</strong> {user?.bio || 'No bio added'}<br />
                <strong>Join Date:</strong> {new Date().toLocaleDateString()}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <Card.Title>Activity Status</Card.Title>
              <Card.Text>
                <span className="text-success">●</span> Active Now<br />
                Last Login: {new Date().toLocaleString()}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <Card.Title>Quick Actions</Card.Title>
              <div className="d-grid gap-2">
                <Button variant="outline-primary" size="sm" onClick={handleEditProfileClick}>
                  Edit Profile
                </Button>
                <Button variant="outline-secondary" size="sm" onClick={() => navigate("/settings")}>Settings</Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <EditProfile show={showEditProfile} handleClose={handleCloseEditProfile} />
    </Container>
  );
};

export default Home;
      