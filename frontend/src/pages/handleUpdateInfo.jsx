import React, { useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/EditProfileStyle.css";  
import Footer from "../components/layouts/Footer";
import NavigationBar1 from "../components/layouts/NavigationBar1";

const UpdateInfo = () => {
  const [updateInfo, setUpdateInfo] = useState({
    name: '',
    oldPassword: '',
    newPassword: '',
  });

  const [userData, setUserData] = useState(null); // State for user data

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdateInfo({ ...updateInfo, [name]: value });
  };

  const handleUpdateInfo = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('authToken');
    try {
      const response = await axios.put(
        'http://localhost:8080/api/users/me',
        updateInfo,
        { headers: { Authorization: `Bearer ${token}` } }
      );
  
      alert(response.data.message);
      setUserData(response.data.user); // Update UI with new user data
      setUpdateInfo({ name: '', oldPassword: '', newPassword: '' });
    } catch (error) {
      console.error('Error updating user information:', error);
  
      if (error.response && error.response.status === 400) {
        alert('Old password is incorrect.');
      } else {
        alert(error.response?.data?.message || 'Could not update user information.');
      }
    }
  };

  return (
    <div>
      <NavigationBar1 />
      <Container className="mt-4">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Card className="shadow-lg border-0 rounded-4">
              <Card.Body>
                <h2 className="text-center mb-4">Edit Your Profile</h2>
                <Form onSubmit={handleUpdateInfo}>
                  <Form.Group className="mb-3">
                    <Form.Label>User Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      value={updateInfo.name}
                      onChange={handleChange}
                      placeholder="Update Name"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Old Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="oldPassword"
                      value={updateInfo.oldPassword}
                      onChange={handleChange}
                      placeholder="Old Password"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>New Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="newPassword"
                      value={updateInfo.newPassword}
                      onChange={handleChange}
                      placeholder="New Password"
                      required
                    />
                  </Form.Group>


                  <div className="text-center">
                    <Button variant="success" type="submit" className="btn-submit">
                      Confirm Changes
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      <Footer />
    </div>
  );
};

export default UpdateInfo;
