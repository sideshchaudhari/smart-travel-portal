import TourPackageCard from "../components/TourPackageCard";

const packages = [
  {
    id: 1,
    name: "Goa Holiday Package",
    description: "Enjoy beaches and beautiful sunsets in Goa.",
    price: 9999
  },
  {
    id: 2,
    name: "Manali Adventure Package",
    description: "Explore mountains and enjoy adventure activities.",
    price: 14999
  },
  {
    id: 3,
    name: "Jaipur Heritage Package",
    description: "Explore forts, palaces and historical places.",
    price: 7999
  }
];

function Packages() {
  return (
    <div className="page-container">
      <h1>Tour Packages</h1>
      <p>Choose your favourite travel package.</p>

      <div className="destination-grid">
        {packages.map((item) => (
          <TourPackageCard key={item.id} packageInfo={item} />
        ))}
      </div>
    </div>
  );
}

export default Packages;