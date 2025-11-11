import { useState } from "react";
import "./Bookings.css";

function Bookings(){
    const [bookings,setBookings]=useState([
        {id:1,customer:"Dharani Priya",room:"single",date:"2024-03-12",contact:"9876543210"}
    ])
    return(
        <div className="bookings">
            <h2>Current bookings</h2>
            <table border="1" cellPadding="10" className="btable">
                <thead className="bthead">
                    <tr>
                        <th>ID</th>
                        <th>Customer Name</th>
                        <th>Room</th>
                        <th>Date</th>
                        <th>Contact</th>
                    </tr>
                </thead>
                <tbody>
                    {bookings.map((b)=>(
                        <tr key={b.id}>
                            <td>{b.id}</td>
                            <td>{b.customer}</td>
                            <td>{b.room}</td>
                            <td>{b.date}</td>
                            <td>{b.contact}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Bookings;