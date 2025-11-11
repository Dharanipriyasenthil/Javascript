import React from "react";
import "./Customer.css";

function Customers() {
  const customers = [
    { id: 1, name: "Dharani Priya", contact: "9987674381" },
    { id: 2, name: "Guru", contact: "9876543210" },
    { id: 3, name: "Poos", contact: "9873021041" },
    { id: 4, name: "Sueyga", contact: "8758732310" },
    { id: 5, name: "Ramesh", contact: "6345987981" },
    { id: 6, name: "Kavya", contact: "7085663589" },
    { id: 7, name: "Parthiv", contact: "7987993478" },
    { id: 8, name: "Shanmugam", contact: "8542789955" },
  ];

  return (
    <div className="customer">
      <h2>👤 Customers List</h2>
      <ul className="clist">
        {customers.map(c => (
          <li key={c.id}>{c.name} - 📞 {c.contact}</li>
        ))}
      </ul>
    </div>
  );
}

export default Customers;
