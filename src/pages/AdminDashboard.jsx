import { Link } from "react-router-dom";
import { useState } from "react";
import { getAdminData } from "../data/adminData";

function AdminDashboard() {
  const [data] = useState(getAdminData);

  const activePackages = data.packages.filter(
    (item) => item.status === "Available"
  ).length;

  const activeOffers = data.offers.filter(
    (item) => item.status === "Active"
  ).length;

  const summaryCards = [
    { title: "Total Destinations", count: data.destinations.length, icon: "🌍", color: "blue" },
    { title: "Travel Packages", count: data.packages.length, icon: "🧳", color: "purple" },
    { title: "Total Categories", count: data.categories.length, icon: "📁", color: "orange" },
    { title: "Registered Users", count: data.users.length, icon: "👥", color: "green" },
    { title: "Active Packages", count: activePackages, icon: "✈️", color: "pink" },
    { title: "Active Offers", count: activeOffers, icon: "🎁", color: "yellow" }
  ];

  const categoryCounts = data.categories.map((category) => ({
    name: category,
    count: data.destinations.filter(
      (item) => item.category === category
    ).length
  }));

  const availablePackages = data.packages.filter(
    (item) => item.status === "Available"
  ).length;

  const unavailablePackages = data.packages.filter(
    (item) => item.status === "Unavailable"
  ).length;

  const maxCategoryCount = Math.max(
    1,
    ...categoryCounts.map((item) => item.count)
  );

  return (
    <div>
      <div className="admin-page-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome back, Admin! Here's your travel portal summary.</p>
        </div>
        <span className="admin-date">Admin Panel</span>
      </div>

      {/* Summary Cards */}
      <div className="admin-summary-grid">
        {summaryCards.map((card) => (
          <div className="admin-summary-card" key={card.title}>
            <div className={`summary-icon ${card.color}`}>
              {card.icon}
            </div>
            <div>
              <p>{card.title}</p>
              <h2>{card.count}</h2>
            </div>
          </div>
        ))}
      </div>

      {/* Destination Overview */}
      <section className="admin-panel">
        <div className="admin-panel-heading">
          <h2>Recent Destinations</h2>
          <Link to="/admin/destinations">View All</Link>
        </div>

        <div className="admin-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Country</th>
                <th>Category</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.destinations.slice(0, 5).map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.country}</td>
                  <td>{item.category}</td>
                  <td><span className="status-active">{item.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Package Overview */}
      <section className="admin-panel">
        <div className="admin-panel-heading">
          <h2>Recent Travel Packages</h2>
          <Link to="/admin/packages">View All</Link>
        </div>

        <div className="admin-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Package</th>
                <th>Destination</th>
                <th>Duration</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.packages.slice(0, 5).map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.destination}</td>
                  <td>{item.duration}</td>
                  <td>₹{item.price}</td>
                  <td>{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* User and Offers Overview */}
      <div className="admin-two-column">
        <section className="admin-panel">
          <div className="admin-panel-heading">
            <h2>Recent Users</h2>
            <Link to="/admin/users">View All</Link>
          </div>

          {data.users.slice(0, 5).map((user) => (
            <div className="admin-list-item" key={user.id}>
              <div>
                <strong>{user.name}</strong>
                <p>{user.email}</p>
                <small>{user.date}</small>
              </div>
              <span className={user.status === "Active" ? "status-active" : "status-inactive"}>
                {user.status}
              </span>
            </div>
          ))}
        </section>

        <section className="admin-panel">
          <div className="admin-panel-heading">
            <h2>Offers & Promotions</h2>
            <Link to="/admin/offers">View All</Link>
          </div>

          {data.offers.slice(0, 5).map((offer) => (
            <div className="admin-list-item" key={offer.id}>
              <div>
                <strong>{offer.title}</strong>
                <p>{offer.discount}% discount</p>
                <small>Valid until: {offer.validity}</small>
              </div>
              <span className={offer.status === "Active" ? "status-active" : "status-inactive"}>
                {offer.status}
              </span>
            </div>
          ))}
        </section>
      </div>

      {/* Charts */}
      <div className="admin-two-column">
        <section className="admin-panel">
          <h2>Destinations by Category</h2>

          {categoryCounts.map((item) => (
            <div className="chart-row" key={item.name}>
              <div className="chart-label">
                <span>{item.name}</span>
                <strong>{item.count}</strong>
              </div>
              <div className="chart-track">
                <div
                  className="chart-fill"
                  style={{ width: `${(item.count / maxCategoryCount) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </section>

        <section className="admin-panel">
          <h2>Packages by Availability</h2>

          <div className="availability-chart">
            <div>
              <h2>{availablePackages}</h2>
              <p>Available</p>
              <div className="chart-track">
                <div
                  className="chart-fill"
                  style={{
                    width: `${data.packages.length ? (availablePackages / data.packages.length) * 100 : 0}%`
                  }}
                />
              </div>
            </div>

            <div>
              <h2>{unavailablePackages}</h2>
              <p>Unavailable</p>
              <div className="chart-track">
                <div
                  className="chart-fill unavailable-fill"
                  style={{
                    width: `${data.packages.length ? (unavailablePackages / data.packages.length) * 100 : 0}%`
                  }}
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Recent Activities */}
      <section className="admin-panel">
        <h2>Recent Admin Activities</h2>

        {data.activities.map((activity, index) => (
          <div className="activity-item" key={index}>
            <span>●</span>
            <p>{activity}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default AdminDashboard;