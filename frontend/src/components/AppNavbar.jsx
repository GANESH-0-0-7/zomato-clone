import { Badge, Container, Nav, Navbar } from 'react-bootstrap';
import { FaShoppingBag, FaUserShield } from 'react-icons/fa';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const AppNavbar = () => {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Navbar expand="lg" bg="white" className="border-bottom sticky-top app-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand-logo">
          zomaato
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto align-items-lg-center gap-lg-2">
            <Nav.Link as={NavLink} to="/">
              Home
            </Nav.Link>
            {user && (
              <Nav.Link as={NavLink} to="/orders">
                Orders
              </Nav.Link>
            )}
            {user?.role === 'admin' && (
              <Nav.Link as={NavLink} to="/admin">
                <FaUserShield className="me-1" /> Admin
              </Nav.Link>
            )}
            <Nav.Link as={NavLink} to="/cart" className="cart-link">
              <FaShoppingBag className="me-1" />
              Cart <Badge bg="danger">{items.length}</Badge>
            </Nav.Link>
            {user ? (
              <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
                Logout
              </button>
            ) : (
              <Nav.Link as={NavLink} to="/login" className="btn btn-danger text-white px-3">
                Login
              </Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
