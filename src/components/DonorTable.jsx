import { Container, Table, Card, Badge } from "react-bootstrap";

export default function DonorTable() {
  const donors = [
    {
      id: 1,
      name: "Aarav Patel",
      amount: "₹5,000",
      date: "2025-10-02",
      type: "One-time",
    },
    {
      id: 2,
      name: "Sneha Reddy",
      amount: "₹3,500",
      date: "2025-10-04",
      type: "Monthly",
    },
    {
      id: 3,
      name: "Rohan Das",
      amount: "₹10,000",
      date: "2025-10-08",
      type: "One-time",
    },
    {
      id: 4,
      name: "Priya Sharma",
      amount: "₹2,500",
      date: "2025-10-12",
      type: "Monthly",
    },
    {
      id: 5,
      name: "Karan Mehta",
      amount: "₹7,000",
      date: "2025-10-15",
      type: "Quarterly",
    },
  ];

  return (
    <Container className="my-5">
      <Card className="p-4 shadow border-0">
        <h4 className="fw-bold text-center mb-4 text-primary">
          💖 Recent Donors
        </h4>
        <Table responsive hover bordered className="align-middle text-center">
          <thead
            className="table-danger text-white"
            style={{ background: "linear-gradient(90deg, #ff416c, #ff4b2b)" }}
          >
            <tr>
              <th>ID</th>
              <th>Donor Name</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {donors.map((d) => (
              <tr key={d.id}>
                <td>{d.id}</td>
                <td>{d.name}</td>
                <td>{d.amount}</td>
                <td>{d.date}</td>
                <td>
                  <Badge bg="light" text="dark">
                    {d.type}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </Container>
  );
}
