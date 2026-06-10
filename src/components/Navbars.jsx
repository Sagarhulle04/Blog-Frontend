import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { removeUser } from "../store/slice/user";
import { toast } from "react-toastify";

function Navbars() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);

  function handleLogout() {
    try {
      dispatch(removeUser());
      localStorage.removeItem("blog");
      toast.success("Logged Out");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "An error occurred");
      navigate("/login");
    }
  }

  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand as={Link} to="/">
          Blog-App
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {user?.existingUser ? (
              <>
                <Nav.Link as={Link} to="/create">
                  Create Blog
                </Nav.Link>
                <Nav.Link as={Link} to="/profile">
                  {user.existingUser.name}
                </Nav.Link>

                <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/register">
                  Register
                </Nav.Link>

                <Nav.Link as={Link} to="/login">
                  Login
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navbars;
