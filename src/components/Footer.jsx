import { Container } from "react-bootstrap";
import { FaHeart } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="text-white text-center py-4 mt-5"
      style={{
        background: "linear-gradient(90deg, #ff416c, #ff4b2b)",
      }}
    >
      <Container>
        <p className="mb-0">
          © {new Date().getFullYear()} Donation Dashboard | Made with{" "}
          <FaHeart className="text-warning mx-1" /> for a cause that matters.
        </p>
      </Container>
    </footer>
  );
}
