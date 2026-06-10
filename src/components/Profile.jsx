import axios from "axios";
import { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Container from "react-bootstrap/Container";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { addUser } from "../store/slice/user";

function Profile() {
  const user = useSelector((store) => store.user?.existingUser);
  const token = localStorage.getItem("blog");
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [file, setFile] = useState(null);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  async function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    if (file) {
      formData.append("file", file);
    }

    try {
      const res = await axios.put(
        "https://final-blog-uzg2.onrender.com/updateProfile",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        },
      );

      // Update Redux state
      // The backend returns user, but our redux store expects { existingUser: ... }
      dispatch(addUser({ existingUser: res.data.user, token }));
      toast.success("Profile Updated Successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    }
  }

  if (!user) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  return (
    <Container className="py-5">
      <div
        className="custom-card p-4 mx-auto text-center"
        style={{ maxWidth: "500px" }}
      >
        <h2 className="mb-4">My Profile</h2>
        <div className="mb-4">
          <img
            src={user.photoURL}
            alt="Profile"
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "3px solid #0d6efd",
            }}
          />
        </div>
        <Form onSubmit={handleSubmit} className="text-start">
          <Form.Group className="mb-3" controlId="formBasicName">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Email Address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-4" controlId="formBasicFile">
            <Form.Label>Update Profile Picture (Optional)</Form.Label>
            <Form.Control
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100">
            Save Changes
          </Button>
        </Form>
      </div>
    </Container>
  );
}

export default Profile;
