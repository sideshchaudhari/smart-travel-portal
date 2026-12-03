import destinations from "../data/destinations";
import DestinationList from "../components/DestinationList";

function Destinations() {
  return (
    <div className="page-container">
      <h1>Explore Destinations</h1>
      <p>Discover beautiful places to visit.</p>

      <DestinationList destinations={destinations} />
    </div>
  );
}

export default Destinations;