import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

export default function Events() {
  return (
    <>
      <Navbar />

      <div className="container" style={{ padding: "120px 0", color: "white" }}>
        <h1>All Events</h1>
        <p>All events will be displayed here.</p>
      </div>

      <Footer />
    </>
  );
}