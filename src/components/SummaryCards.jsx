import { Container, Row, Col, Card } from "react-bootstrap";
import { FaUsers, FaRupeeSign, FaChartLine } from "react-icons/fa";

export default function SummaryCards() {
  const stats = [
    {
      icon: <FaRupeeSign size={36} className="text-success" />,
      title: "Total Donations",
      value: "₹1,20,000",
      color: "#E8F5E9",
    },
    {
      icon: <FaUsers size={36} className="text-primary" />,
      title: "Total Donors",
      value: "85",
      color: "#E3F2FD",
    },
    {
      icon: <FaChartLine size={36} className="text-danger" />,
      title: "Growth Rate",
      value: "12%",
      color: "#FFEBEE",
    },
  ];

  return (
    <Container className="my-5">
      <Row className="g-4">
        {stats.map((item, i) => (
          <Col md={4} key={i}>
            <Card
              className="border-0 shadow-sm p-4 h-100 text-center hover-card"
              style={{ backgroundColor: item.color }}
            >
              <div className="mb-3">{item.icon}</div>
              <h6 className="fw-bold text-secondary">{item.title}</h6>
              <h3 className="fw-bold mt-2">{item.value}</h3>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
