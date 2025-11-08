import { Line } from "react-chartjs-2";
import { Container, Card } from "react-bootstrap";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend
);

export default function DonationChart() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
    datasets: [
      {
        label: "Monthly Donations (₹)",
        data: [15000, 20000, 25000, 18000, 30000, 32000, 29000, 35000],
        borderColor: "#ff4b2b",
        backgroundColor: "rgba(255,75,43,0.2)",
        borderWidth: 3,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: "#ff416c",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: {
        display: true,
        text: "Donation Trends (Monthly)",
        color: "#333",
        font: { size: 16, weight: 600 },
      },
    },
    scales: {
      y: { ticks: { color: "#555" } },
      x: { ticks: { color: "#555" } },
    },
  };

  return (
    <Container className="my-5">
      <Card className="p-4 shadow border-0">
        <h4 className="fw-bold text-center mb-4 text-danger">
          📈 Donation Trends
        </h4>
        <Line data={data} options={options} />
      </Card>
    </Container>
  );
}
