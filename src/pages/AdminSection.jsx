import { useState } from "react";
import { getAdminData } from "../data/adminData";

function AdminSection({ section }) {
  const [data] = useState(getAdminData);
  const [search, setSearch] = useState("");

  const sections = {
    destinations: {
      title: "Manage Destinations",
      columns: ["Name", "Country", "Category", "Status"],
      rows: data.destinations.map((item) => [
        item.name, item.country, item.category, item.status
      ])
    },
    packages: {
      title: "Manage Travel Packages",
      columns: ["Package", "Destination", "Duration", "Price", "Status"],
      rows: data.packages.map((item) => [
        item.name, item.destination, item.duration, `₹${item.price}`, item.status
      ])
    },
    categories: {
      title: "Manage Categories",
      columns: ["Category"],
      rows: data.categories.map((item) => [item])
    },
    users: {
      title: "Manage Users",
      columns: ["Name", "Email", "Registration Date", "Status"],
      rows: data.users.map((item) => [
        item.name, item.email, item.date, item.status
      ])
    },
    offers: {
      title: "Offers & Promotions",
      columns: ["Offer", "Discount", "Validity", "Status"],
      rows: data.offers.map((item) => [
        item.title, `${item.discount}%`, item.validity, item.status
      ])
    },
    settings: {
      title: "Admin Settings",
      columns: [],
      rows: []
    }
  };

  const current = sections[section];

  if (!current) {
    return <h2>Page not found</h2>;
  }

  const filteredRows = current.rows.filter((row) =>
    row.join(" ").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="admin-panel">
      <div className="admin-page-heading">
        <div>
          <h1>{current.title}</h1>
          <p>View and manage your travel portal information.</p>
        </div>
      </div>

      {section === "settings" ? (
        <div className="settings-card">
          <h2>Admin Profile</h2>
          <p><strong>Name:</strong> Admin</p>
          <p><strong>Email:</strong> admin@travel.com</p>
          <p><strong>Role:</strong> Administrator</p>
          <p><strong>Storage:</strong> Browser LocalStorage</p>
        </div>
      ) : (
        <>
          <input
            className="admin-search"
            type="search"
            placeholder={`Search ${section}...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="admin-table-wrapper">
            <table>
              <thead>
                <tr>
                  {current.columns.map((column) => (
                    <th key={column}>{column}</th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredRows.length > 0 ? (
                  filteredRows.map((row, index) => (
                    <tr key={index}>
                      {row.map((value, cellIndex) => (
                        <td key={cellIndex}>{value}</td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={current.columns.length}>
                      No matching records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}

export default AdminSection;