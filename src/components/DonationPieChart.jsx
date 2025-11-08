import { Pie } from "react-chartjs-2";
import { Container, Card } from "react-bootstrap";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

export default function DonationPieChart({ darkMode }) {
  const data = {
    labels: ["One-Time", "Monthly", "Quarterly"],
    datasets: [
      {
        data: [45, 35, 20],
        backgroundColor: ["#ff6384", "#36a2eb", "#ffcd56"],
        borderColor: darkMode ? "#222" : "#fff",
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // allows custom sizing
    plugins: {
      legend: {
        position: "bottom",
        labels: { color: darkMode ? "#fff" : "#333" },
      },
    },
    layout: {
      padding: 10,
    },
  };

  return (
    <Container className="my-5">
      <Card
        className={`p-4 shadow border-0 text-center ${
          darkMode ? "bg-dark text-light" : ""
        }`}
      >
        <h4 className="fw-bold mb-4">🎯 Donation Type Breakdown</h4>
        <div
          style={{
            height: "300px", // smaller, clean size
            maxWidth: "400px",
            margin: "0 auto",
          }}
        >
          <Pie data={data} options={options} />
        </div>
      </Card>
    </Container>
  );
}
