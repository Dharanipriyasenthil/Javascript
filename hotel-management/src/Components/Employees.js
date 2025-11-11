import React from "react";
import "./Employees.css";

function Employees() {
  const employees = [
    { id: 1, name: "Dharani Priya", joiningDate: "2022-04-15", shift: "Morning", salary: 30000 },
    { id: 2, name: "Anjali", joiningDate: "2023-02-10", shift: "Evening", salary: 28000 },
    { id: 3, name: "Karthik", joiningDate: "2021-09-20", shift: "Night", salary: 35000 },
    { id: 4, name: "Renu", joiningDate: "2024-08-10", shift: "Morning", salary: 23000 },
    { id: 5, name: "Radha", joiningDate: "2021-10-03", shift: "Evening", salary: 35000 },
    { id: 6, name: "Vino", joiningDate: "2023-04-12", shift: "Night", salary: 25000 },
    { id: 7, name: "Meyha", joiningDate: "2024-01-07", shift: "Night", salary: 23000 }
  ];

  return (
    <div className="employee">
      <h2>👩‍💼 Employee Details</h2>
      <table border="1" cellPadding="10" className="table">
        <thead className="thead">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Joining Date</th>
            <th>Shift</th>
            <th>Salary (₹)</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.joiningDate}</td>
              <td>{emp.shift}</td>
              <td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Employees;
