import React from "react";
import { Link } from "react-router-dom";
import jeeva  from"../assets/jeeva.jpeg";

function Footer() {
  return (
    <footer className="footer-bg text-white pt-4 pb-3">
      <div className="container">
        <div className="row align-items-center">

         
          <div className="col-md-6 text-center text-md-start">
             <img
                src={jeeva}
                alt="Jeeva Aari Work Logo"
                width="80"
                height="80"
                className="me-2 rounded-circle"
              />
            <span className="fw-bold text-warning">Jeeva Aari Work</span>
            <p className="mb-1"><i className="bi bi-telephone-fill me-2 text-warning"></i> 8778784892</p>
            <p className="mb-1"><i className="bi bi-envelope-fill me-2 text-warning"></i> rsureshjeevi@gmail.com</p>
            <p><i className="bi bi-geo-alt-fill me-2 text-warning"></i> 27, Rajaji St,
              Arisi kadai sandhu,
              Chengalpattu,Tamil Nadu 603001</p>
              </div>

      
          <div className="col-md-6 text-center text-md-end mt-3 mt-md-0">
            <a href="https://wa.me/8778784892" className="social-icon whatsapp" target="_blank" rel="noopener noreferrer">
              <i className="bi bi-whatsapp"></i>
            </a>

            <a href= "https://instagram.com/rsureshjeevi"className="social-icon instagram" target="_blank" rel="noopener noreferrer">
              <i className="bi bi-instagram"></i>
            </a>
          </div>

        </div>

        <hr className="border-light mt-3" />

        <p className="text-center m-0">© 2025 Jeeva Aari Work | All Rights Reserved</p>
      </div>
    </footer>
  );
}

export default Footer;
