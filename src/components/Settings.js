import React, { useState } from "react";
import { Container, Card, Form, Button, Modal, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Settings = () => {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("user")) || {};
  const [name, setName] = useState(storedUser.name || "");
  const [email, setEmail] = useState(storedUser.email || "");
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [darkTheme, setDarkTheme] = useState(localStorage.getItem("theme") === "dark");
  const [showDelete, setShowDelete] = useState(false);

  const saveProfile = (e) => {
    e.preventDefault();
    const user = { ...storedUser, name, email };
    localStorage.setItem("user", JSON.stringify(user));
    alert("Profile saved.");
  };

  const changePassword = (e) => {
    e.preventDefault();
    if (!currentPwd || !newPwd || !confirmPwd) return alert("Fill all password fields.");
    if (currentPwd !== storedUser.password) return alert("Current password is incorrect.");
    if (newPwd !== confirmPwd) return alert("New passwords do not match.");
    const updated = { ...storedUser, password: newPwd };
    localStorage.setItem("user", JSON.stringify(updated));
    setCurrentPwd(""); setNewPwd(""); setConfirmPwd("");
    alert("Password updated.");
  };

  const toggleTheme = () => {
    const next = !darkTheme;
    setDarkTheme(next);
    localStorage.setItem("theme", next ? "dark" : "light");
    alert(`Theme set to ${next ? "dark" : "light"}.`);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/signin");
  };

  const confirmDelete = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("loggedIn");
    setShowDelete(false);
    alert("Account deleted.");
    navigate("/signup");
  };

  return (
    <Container className="py-4">
      {/* Add a Home / Back button that navigates to the dashboard */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">Settings</h3>
        <div>
          <Button variant="outline-primary" onClick={() => navigate("/Home")} className="me-2">
            Back to Home
          </Button>
          {/* <Button variant="secondary" onClick={() => navigate("/")}>
            Home (root)
          </Button> */}
        </div>
      </div>

      <Row className="g-4">
        <Col md={6}>
          <Card className="p-3">
            <Card.Title>Profile</Card.Title>
            <Form onSubmit={saveProfile}>
              <Form.Group className="mb-2">
                <Form.Label>Name</Form.Label>
                <Form.Control value={name} onChange={(e) => setName(e.target.value)} />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </Form.Group>
              <div className="d-flex gap-2 justify-content-end">
                <Button variant="secondary" onClick={() => { setName(storedUser.name||""); setEmail(storedUser.email||""); }}>
                  Reset
                </Button>
                <Button type="submit" variant="primary">Save</Button>
              </div>
            </Form>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="p-3">
            <Card.Title>Password</Card.Title>
            <Form onSubmit={(e) => {
              e.preventDefault();
              if (!currentPwd || !newPwd || !confirmPwd) return alert("Fill all password fields.");
              if (currentPwd !== storedUser.password) return alert("Current password is incorrect.");
              if (newPwd !== confirmPwd) return alert("New passwords do not match.");
              const updated = { ...storedUser, password: newPwd };
              localStorage.setItem("user", JSON.stringify(updated));
              setCurrentPwd(""); setNewPwd(""); setConfirmPwd("");
              alert("Password updated.");
            }}>
              <Form.Group className="mb-2">
                <Form.Label>Current password</Form.Label>
                <Form.Control type="password" value={currentPwd} onChange={(e) => setCurrentPwd(e.target.value)} />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>New password</Form.Label>
                <Form.Control type="password" value={newPwd} onChange={(e) => setNewPwd(e.target.value)} />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Confirm new password</Form.Label>
                <Form.Control type="password" value={confirmPwd} onChange={(e) => setConfirmPwd(e.target.value)} />
              </Form.Group>
              <div className="d-flex gap-2 justify-content-end">
                <Button variant="outline-secondary" onClick={() => { setCurrentPwd(""); setNewPwd(""); setConfirmPwd(""); }}>
                  Clear
                </Button>
                <Button type="submit" variant="success">Change Password</Button>
              </div>
            </Form>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="p-3">
            <Card.Title>Appearance</Card.Title>
            <Card.Body>
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <div><strong>Theme</strong></div>
                  <div className="text-muted">Toggle between light and dark</div>
                </div>
                <Button variant={darkTheme ? "dark" : "outline-dark"} onClick={() => {
                  const next = !darkTheme;
                  setDarkTheme(next);
                  localStorage.setItem("theme", next ? "dark" : "light");
                  alert(`Theme set to ${next ? "dark" : "light"}.`);
                }}>
                  {darkTheme ? "Dark" : "Light"}
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="p-3 border-danger">
            <Card.Title className="text-danger">Danger Zone</Card.Title>
            <Card.Body>
              <div className="d-flex gap-2">
                <Button variant="outline-danger" onClick={() => setShowDelete(true)}>Delete Account</Button>
                <Button variant="danger" onClick={handleLogout}>Logout</Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Modal show={showDelete} onHide={() => setShowDelete(false)}>
        <Modal.Header closeButton><Modal.Title>Confirm Delete</Modal.Title></Modal.Header>
        <Modal.Body>Deleting your account is permanent. This will remove all local profile data. Continue?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDelete(false)}>Cancel</Button>
          <Button variant="danger" onClick={confirmDelete}>Delete Account</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Settings;