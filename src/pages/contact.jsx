import React from "react";
const whatsappLink = "https://wa.me/8778784892";
const instagramLink = "https://instagram.com/rsureshjeevi";

function Contact() {
  return (
    <div
      className="contact-page text-light py-5">
      <div className="container">
        <h2 className="fw-bold text-center mb-5 text-warning">Contact Us</h2>

        <div className="row">
          <div className="col-md-5 mb-4">
            <h4 className="fw-bold text-white mb-3">Contact Details</h4>
            <p><strong> <i class="bi bi-telephone-outbound-fill me-2 text-warning"></i> Phone:</strong> 87787 84892</p>
            <p><strong><i class="bi bi-envelope me-2 text-warning"></i>  Email:</strong> rsureshjeevi@gmail.com</p>
            <p>
              <strong><i className="bi bi-geo-alt-fill me-2 text-warning"></i>Address:</strong><br />
              27, Rajaji St,<br />
              Arisi kadai sandhu,<br />
              Chengalpattu,Tamil Nadu 603001</p>
            <p><strong><i className="bi bi-clock-fill me-2 text-warning"></i> Working Hours:</strong><br /> Monday – Saturday : 9.00 am – 6.00 pm</p>

            <div className="social-links mt-4">
              <a href="https://wa.me/8778784892" target="_blank" rel="noopener noreferrer" className="btn btn-success me-3">
                <i className="bi bi-whatsapp"></i> WhatsApp
              </a>

              <a
                href="https://instagram.com/rsureshjeevi" target="_blank"
                rel="noopener noreferrer"
                className="insta-round-btn">
                <i className="bi bi-instagram"></i>
              </a>

            </div>
          </div>


          <div className="col-md-7">
            <h4 className="fw-bold text-white mb-3">Send Us a Message</h4>
            <form className="p-4 rounded-4 shadow-lg bg-dark bg-opacity-50">
              <div className="mb-3">
                <label className="form-label text-white">Your Name</label>
                <input type="text" className="form-control" placeholder="Enter your name" />
              </div>

              <div className="mb-3">
                <label className="form-label text-white">Your Email</label>
                <input type="email" className="form-control" placeholder="Enter your email" />
              </div>

              <div className="mb-3">
                <label className="form-label text-white">Subject</label>
                <input type="text" className="form-control" placeholder="Enter subject" />
              </div>

              <div className="mb-3">
                <label className="form-label text-white">Your Message (optional)</label>
                <textarea className="form-control" rows="4" placeholder="Type your message..."></textarea>
              </div>

              <button type="submit" className="btn btn-warning w-100 fw-bold">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
