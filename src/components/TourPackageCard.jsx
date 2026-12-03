function TourPackageCard({ packageInfo }) {
  return (
    <div className="destination-card">
      <div className="card-content">
        <h3>{packageInfo.name}</h3>
        <p>{packageInfo.description}</p>
        <h4>Price: ₹{packageInfo.price}</h4>
      </div>
    </div>
  );
}

export default TourPackageCard;