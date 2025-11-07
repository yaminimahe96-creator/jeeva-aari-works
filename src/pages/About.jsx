import React from "react";
import King from "../assets/king.jpeg"; 

function About() {
  return (
    <div className="about-page text-light py-5">
      <div className="container mt-5">
        <div className="row align-items-center">
          
          {/* IMAGE SECTION */}
          <div className="col-md-6 text-center">
            <img src={King}
              alt="About Jeeva Aari Work"
              className="img-fluid rounded-5 shadow-lg"
              style={{ width: "400px", height: "400px", objectFit: "cover" }}
            />
          </div>

          {/* TEXT SECTION */}
          <div className="col-md-6 mt-4 mt-md-0">
            <h2 className="fw-bold mb-3 text-warning">About Jeeva Aari Work</h2>
            <p>
              <strong>Jeeva Aari Work</strong>, is your trusted Aari design destination in Chengalpattu.
               We offer a wide range of handcrafted Aari work blouses — 
              from bridal embroidery to simple daily wear and customized creations.
            </p>
            <p>
             Every thread we weave carries our passion for design, ensuring your outfit feels truly special.
            </p>
            <p className="mt-4 fw-semibold text-warning">
          Quality • Creativity • Perfection — That’s our promise.
        </p>
          </div>
{/* FEATURES SECTION */}
<div className="features-section text-center text-dark py-5">
  <div className="container">
    <h2 className="fw-bold mb-4 text-warning">Why Choose Us</h2>
    <div className="row justify-content-center">
      <div className="col-md-8">
        <ul className="list-unstyled text-start fs-5">
          <li className="feature-item">
            <i className="bi bi-check-circle-fill text-warning  me-2"></i>
            Professional Dealing
          </li>
          <li className="feature-item">
            <i className="bi bi-check-circle-fill text-warning me-2"></i>
            Unique Designs
          </li>

          <li className="feature-item">
            <i className="bi bi-check-circle-fill text-warning me-2"></i>
            Affordable Pricing
          </li>
          <li className="feature-item">
            <i className="bi bi-check-circle-fill text-warning me-2"></i>
            Stitching Available
          </li>
      
        </ul>
      </div>
    </div>
  </div>
</div>

        </div>
      </div>
    </div>
  );
}

export default About;
