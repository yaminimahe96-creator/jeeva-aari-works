import React from 'react'
import Bridal1 from "../assets/bridal1.jpeg";
import Bridal2 from "../assets/bridal2.jpeg";
import Bridal3 from "../assets/bridal3.jpeg";
import Bridal4 from "../assets/bridal4.jpeg";
import Simple1 from "../assets/simple1.jpeg";
import Simple2 from "../assets/simple2.jpeg";
import Simple3 from "../assets/simple3.jpeg";
import Simple4 from "../assets/simple4.jpeg";
import Custom1 from "../assets/custom1.jpeg";
import Custom2 from "../assets/custom2.jpeg";
import Custom3 from "../assets/custom3.jpeg";
import Custom4 from "../assets/custom4.jpeg";
function Gallery() {

  const bridal = [Bridal1, Bridal2, Bridal3, Bridal4];
  const simple = [Simple1, Simple2, Simple3, Simple4];
  const customized = [Custom1, Custom2, Custom3, Custom4];
  return (
    <div className="gallery-page text-center py-5">
      <div className="container">
        <h1 className="fw-bold mb-4 text-warning">Jeeva's Art of Aari</h1>
        <p className="text-light mb-5">
          <i>From bridal dreams to daily elegance — find your perfect Aari design here.</i>
        </p>

        {/* Bridal Section */}
        <h2 className="text-warning mb-2">Bridal Aari Designs</h2>
        <div className="row g-4 mb-5">
          {bridal.map((img, i) => (
            <div className="col-sm-6 col-md-3" key={i}>
              <div className="gallery-item shadow-lg rounded-5 overflow-hidden">
                <img
                  src={img}
                  alt={`Bridal ${i + 1}`}
                  className="img-fluid gallery-img"
                />
              </div>
            </div>
          ))}
          {/* Simple Section */}
          <h2 className="text-warning mb-2">Simple Aari Designs</h2>
          <div className="row g-4 mb-5">
            {simple.map((img, i) => (
              <div className="col-sm-6 col-md-3" key={i}>
                <div className="gallery-item shadow-lg rounded-4 overflow-hidden">
                  <img
                    src={img}
                    alt={`Simple ${i + 1}`}
                    className="img-fluid gallery-img"
                  />
                </div>
              </div>
            ))}
          </div>
           </div>
<h2 className="text-warning mb-3">Customized Designs</h2>
<div className="row g-4 ">
          {customized.map((img, i) => (
            <div className="col-sm-6 col-md-3" key={i}>
              <div className="gallery-item shadow-lg rounded-4 overflow-hidden">
                <img
                  src={img}
                 alt={`Customized ${i + 1}`} 
                  className="img-fluid gallery-img"
                />
              </div>
              </div>
          ))}
      </div>
      </div>
    </div>
  );
}

export default Gallery;