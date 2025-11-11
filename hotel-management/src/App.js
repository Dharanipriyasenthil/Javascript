import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Employees from "./Components/Employees";
import Rooms from "./Components/Room";
import Customers from "./Components/Customers";
import Bookings from "./Components/Bookings";
import "./App.css"

function App() {
  return (
    <div className="App">
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/customers" element={<Customers/>}/>
        <Route path="/bookings" element={<Bookings/>}/>
      </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;
