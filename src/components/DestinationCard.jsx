import { Link } from "react-router-dom";

function DestinationCard({ destination }) {
  return (
    <div className="destination-card">
      <img src={destination.image} alt={destination.name} />

      <div className="card-content">
        <h3>{destination.name}</h3>

        <p>{destination.country}</p>

        <p>{destination.description}</p>

        <h4>Starting from ₹{destination.price}</h4>

        <Link
          to={`/destinations/${destination.id}`}
          className="details-button"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default DestinationCard;