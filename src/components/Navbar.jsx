import React from 'react'
import {Link} from 'react-router-dom';
import jeeva  from"../assets/jeeva.jpeg";

function Navbar() {
  return (
   <nav
  className="navbar navbar-expand-lg navbar-dark">

      <div className="container-fluid">
        <Link className="navbar-brand d-flex align-items-center" to="/">
  <img
    src={jeeva}
    alt="Jeeva Aari Work Logo"
    width="80"
    height="80"
    className="me-2 rounded-circle"
  />
  <span className="fw-bold text-warning">Jeeva Aari Work</span>
</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">
                <i className="bi bi-house-door "></i> Home</Link>

            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">
                <i className="bi bi-person-lines-fill"></i> About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/gallery">
                <i className="bi bi-images"></i> Gallery</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                <i className="bi bi-person-rolodex"></i> Contact</Link>
            </li>
          </ul>

        </div>
      </div>
    </nav>
  )
}

export default Navbar