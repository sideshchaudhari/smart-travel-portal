import { Link } from "react-router-dom";
import destinations from "../data/destinations";

const packages = [
  {
    id: 1,
    name: "Goa Holiday",
    description: "Enjoy beaches and beautiful sunsets.",
    price: 9999,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2"
  },
  {
    id: 2,
    name: "Manali Adventure",
    description: "Explore mountains and snow-covered valleys.",
    price: 14999,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23"
  },
  {
    id: 3,
    name: "Jaipur Heritage",
    description: "Discover royal palaces and historical forts.",
    price: 7999,
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a"
  }
];

const categories = [
  { name: "Beaches", icon: "🏖️" },
  { name: "Mountains", icon: "🏔️" },
  { name: "Heritage", icon: "🏰" },
  { name: "Adventure", icon: "🧗" }
];

function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="travel-hero">
        <div className="hero-content">
          <p className="hero-tag">EXPLORE THE WORLD</p>

          <h1>
            Discover Your Next
            <br />
            Beautiful Journey
          </h1>

          <p>
            Explore amazing destinations, find exciting travel
            packages and make unforgettable memories.
          </p>

          <Link to="/destinations" className="hero-button">
            Explore Destinations
          </Link>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="summary-section">
        <div className="summary-card">
          <h2>{destinations.length}</h2>
          <p>Total Destinations</p>
        </div>

        <div className="summary-card">
          <h2>{packages.length}</h2>
          <p>Available Packages</p>
        </div>

        <div className="summary-card">
          <h2>{categories.length}</h2>
          <p>Travel Categories</p>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="home-section">
        <div className="section-heading">
          <div>
            <h2>Featured Destinations</h2>
            <p>Explore some of our popular places.</p>
          </div>

          <Link to="/destinations">View All</Link>
        </div>

        <div className="home-card-grid">
          {destinations.slice(0, 3).map((destination) => (
            <div className="home-card" key={destination.id}>
              <img src={destination.image} alt={destination.name} />

              <div className="home-card-content">
                <h3>{destination.name}</h3>
                <p>{destination.description}</p>
                <h4>Starting ₹{destination.price}</h4>

                <Link to={`/destinations/${destination.id}`}>
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="category-section">
        <h2>Explore By Category</h2>
        <p>Choose the type of experience you love.</p>

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              to="/destinations"
              className="category-card"
              key={category.name}
            >
              <span>{category.icon}</span>
              <h3>{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Packages */}
      <section className="home-section">
        <div className="section-heading">
          <div>
            <h2>Popular Travel Packages</h2>
            <p>Find a package for your next holiday.</p>
          </div>

          <Link to="/packages">View All</Link>
        </div>

        <div className="home-card-grid">
          {packages.map((item) => (
            <div className="home-card" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="home-card-content">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <h4>₹{item.price}</h4>

                <Link to="/packages">Explore Packages</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Promotional Section */}
      <section className="promo-section">
        <div>
          <p>PLAN YOUR NEXT ADVENTURE</p>
          <h2>Your Journey Starts Here!</h2>
          <p>
            Find your favourite destination and start planning
            your next memorable trip.
          </p>
          <Link to="/contact" className="hero-button">
            Contact Us
          </Link>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="quick-links">
        <h2>Explore TravelWorld</h2>

        <Link to="/destinations">Destinations</Link>
        <Link to="/packages">Packages</Link>
        <Link to="/favorites">My Favorites</Link>
        <Link to="/contact">Contact Us</Link>
      </section>

    </div>
  );
}

export default Home;