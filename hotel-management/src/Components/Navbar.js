// import react from "react";
import {Link} from "react-router-dom";
import "./Navbar.css";
function Navbar(){
    return(
        <nav className="navbar">
            <ul className="list">
                <li><Link to= "/">Home</Link></li>
                <li><Link to= "/rooms">Rooms</Link></li>
                <li><Link to= "/employees">Employees</Link></li>
                <li><Link to= "/customers">Customers</Link></li>
                <li><Link to= "/bookings">Bookings</Link></li>
            </ul>
        </nav>
    )
}

export default Navbar;