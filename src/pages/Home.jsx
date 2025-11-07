import React from "react";
import { Link } from "react-router-dom";
import Bridal from "../assets/work.jpeg";

function Home() {
  return (
    <div className="home">
      <div className="container mt-1">
        <div className="row align-items-center">
          <div className="col-md-6 text-center">
            <img src={Bridal}
  alt="Bridal Aari Work"
  className="img-fluid rounded-5"
  style={{ width: "500px", height: "500px", objectFit: "cover" }}
  
/>

          </div>
          <div className="col-md-6 text-center text-md-start text-white">
            <p><i>Aari Work Blouse Starting at ₹1000</i></p>
            <h1 className="fw-bold">Trusted Aari Work Designers for Every Occasion</h1>
            <p>At <b> Jeeva Aari Work</b>, we create beautifully detailed 
              Aari work blouses that reflect grace and tradition. From bridal masterpieces to simple daily wear designs, our artisans craft every blouse with care and creativity. Discover timeless embroidery and customized patterns that make every outfit truly special.</p>
            <Link to="/gallery" className="btn btn-outline-light mt-3">
              View Gallery
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
