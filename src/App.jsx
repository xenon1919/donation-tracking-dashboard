import NavbarComp from "./components/NavbarComp";
import SummaryCards from "./components/SummaryCards";
import DonationChart from "./components/DonationChart";
import DonorTable from "./components/DonorTable";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <NavbarComp />
      <SummaryCards />
      <DonationChart />
      <DonorTable />
      <Footer />
    </>
  );
}
