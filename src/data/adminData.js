const defaultAdminData = {
  destinations: [
    { id: 1, name: "Goa", country: "India", category: "Beach", status: "Active" },
    { id: 2, name: "Manali", country: "India", category: "Mountain", status: "Active" },
    { id: 3, name: "Jaipur", country: "India", category: "Heritage", status: "Active" },
    { id: 4, name: "Kerala", country: "India", category: "Nature", status: "Active" }
  ],

  packages: [
    { id: 1, name: "Goa Holiday", destination: "Goa", duration: "4 Days", price: 9999, status: "Available" },
    { id: 2, name: "Manali Adventure", destination: "Manali", duration: "5 Days", price: 14999, status: "Available" },
    { id: 3, name: "Jaipur Tour", destination: "Jaipur", duration: "3 Days", price: 7999, status: "Unavailable" }
  ],

  categories: ["Beach", "Mountain", "Heritage", "Nature"],

  users: [
    { id: 1, name: "Rahul Sharma", email: "rahul@gmail.com", date: "2026-11-20", status: "Active" },
    { id: 2, name: "Priya Patil", email: "priya@gmail.com", date: "2026-11-22", status: "Active" },
    { id: 3, name: "Amit Verma", email: "amit@gmail.com", date: "2026-11-25", status: "Inactive" }
  ],

  offers: [
    { id: 1, title: "Winter Special", discount: 20, validity: "2027-01-31", status: "Active" },
    { id: 2, title: "Summer Sale", discount: 15, validity: "2026-05-31", status: "Expired" },
    { id: 3, title: "New Year Offer", discount: 25, validity: "2027-01-10", status: "Active" }
  ],

  activities: [
    "New destination added: Kerala",
    "Travel package updated: Goa Holiday",
    "Category created: Nature",
    "User status changed: Amit Verma",
    "New promotional offer created: Winter Special"
  ]
};

export function getAdminData() {
  const savedData = localStorage.getItem("travelAdminData");

  if (savedData) {
    return JSON.parse(savedData);
  }

  localStorage.setItem("travelAdminData", JSON.stringify(defaultAdminData));
  return defaultAdminData;
}

export function saveAdminData(data) {
  localStorage.setItem("travelAdminData", JSON.stringify(data));
}