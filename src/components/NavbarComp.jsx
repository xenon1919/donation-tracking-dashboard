import { Navbar, Container } from "react-bootstrap";
import { FaHandHoldingHeart } from "react-icons/fa";

export default function NavbarComp() {
  return (
    <Navbar
      expand="lg"
      className="shadow-sm py-3"
      style={{
        background: "linear-gradient(90deg, #ff416c, #ff4b2b)",
      }}
    >
      <Container>
        <Navbar.Brand className="fw-bold text-white fs-4">
          <FaHandHoldingHeart className="me-2 mb-1" />
          Donation Dashboard
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
}
