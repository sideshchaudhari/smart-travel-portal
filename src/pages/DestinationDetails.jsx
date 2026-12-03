import { useParams, Link } from "react-router-dom";
import destinations from "../data/destinations";

function DestinationDetails() {
  const { id } = useParams();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  // Handle invalid destination ID
  if (!destination) {
    return (
      <div className="page-container">
        <h1>Destination Not Found!</h1>
        <p>Sorry, this destination does not exist.</p>
        <Link to="/destinations">Back to Destinations</Link>
      </div>
    );
  }

  return (
    <div className="page-container details-page">
      <h1>{destination.name}</h1>

      <img
        src={destination.image}
        alt={destination.name}
        className="details-image"
      />

      <h2>About Destination</h2>
      <p>{destination.description}</p>

      <h2>Popular Attractions</h2>
      <ul>
        {destination.attractions.map((place, index) => (
          <li key={index}>{place}</li>
        ))}
      </ul>

      <h2>Best Time to Visit</h2>
      <p>{destination.bestTime}</p>

      <h2>Estimated Budget</h2>
      <p>{destination.budget}</p>

      <h2>Travel Information</h2>
      <p>{destination.travelInfo}</p>

      <Link to="/destinations" className="back-link">
        Back to Destinations
      </Link>
    </div>
  );
}

export default DestinationDetails;