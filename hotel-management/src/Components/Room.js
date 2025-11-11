import React from "react";
import "./Room.css";

function Rooms() {
  const rooms = [
    { id: 1, type: "Single Room", status: "Available" },
    { id: 2, type: "Double Room", status: "Occupied" },
    { id: 3, type: "Suite", status: "Available" },
  ];

  return (
    <div className="room">
      <h2>🏨 Room Availability</h2>
      <table border="1" cellPadding="10" className="table">
        <thead className="thead">
          <tr>
            <th>Room ID</th>
            <th>Type</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map(room => (
            <tr key={room.id}>
              <td>{room.id}</td>
              <td>{room.type}</td>
              <td style={{ color: room.status === "Available" ? "green" : "red" }}>
                {room.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Rooms;
