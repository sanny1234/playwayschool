import React from 'react';
import classes1 from '../assets/img/classes-1.jpg';
import classes2 from '../assets/img/classes-2.jpg';
import classes3 from '../assets/img/classes-3.jpg';
import classes4 from '../assets/img/classes-4.jpg';
import classes5 from '../assets/img/classes-5.jpg';
import classes6 from '../assets/img/classes-6.jpg';

function Footer() {
  const scrollToTop = (e) => {
    e?.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const galleryImages = [
    classes1, classes2, classes3, classes4, classes5, classes6,
  ];

  return (
    <div>
      <footer className="container-fluid bg-dark text-white-50 footer pt-5 mt-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-lg-3 col-md-6">
              <h3 className="text-white mb-4">Get In Touch</h3>
              <p className="mb-2"><i className="fa fa-map-marker-alt me-3" aria-hidden="true"></i>123 Street, New York, USA</p>
              <p className="mb-2"><i className="fa fa-phone-alt me-3" aria-hidden="true"></i>+012 345 67890</p>
              <p className="mb-2"><i className="fa fa-envelope me-3" aria-hidden="true"></i>info@example.com</p>
              <div className="d-flex pt-2">
                <a className="btn btn-outline-light btn-social" href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                <a className="btn btn-outline-light btn-social" href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                <a className="btn btn-outline-light btn-social" href="#" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
                <a className="btn btn-outline-light btn-social" href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <h3 className="text-white mb-4">Quick Links</h3>
              <a className="btn btn-link text-white-50" href="#about">About Us</a>
              <a className="btn btn-link text-white-50" href="#contact">Contact Us</a>
              <a className="btn btn-link text-white-50" href="#classes">Our Services</a>
              <a className="btn btn-link text-white-50" href="#">Privacy Policy</a>
              <a className="btn btn-link text-white-50" href="#">Terms &amp; Condition</a>
            </div>
            <div className="col-lg-3 col-md-6">
              <h3 className="text-white mb-4">Photo Gallery</h3>
              <div className="row g-2 pt-2">
                {galleryImages.map((src, i) => (
                  <div key={i} className="col-4">
                    <img className="img-fluid rounded bg-light p-1" src={src} alt="Gallery" />
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <h3 className="text-white mb-4">Newsletter</h3>
              <p>Dolor amet sit justo amet elitr clita ipsum elitr est.</p>
              <div className="position-relative mx-auto" style={{ maxWidth: '400px' }}>
                <input className="form-control bg-transparent w-100 py-3 ps-4 pe-5" type="email" placeholder="Your email" aria-label="Newsletter email" />
                <button type="button" className="btn btn-primary py-2 position-absolute top-0 end-0 mt-2 me-2">SignUp</button>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="copyright">
            <div className="row">
              <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                {'\u00A9'} <a className="border-bottom" href="/">Kider</a>, All Right Reserved. Designed By <a className="border-bottom" href="https://htmlcodex.com" target="_blank" rel="noopener noreferrer">HTML Codex</a>
              </div>
              <div className="col-md-6 text-center text-md-end">
                <div className="footer-menu">
                  <a href="/">Home</a>
                  <a href="#">Cookies</a>
                  <a href="#">Help</a>
                  <a href="#">FAQs</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <a href="#" className="btn btn-lg btn-primary btn-lg-square back-to-top" onClick={scrollToTop} aria-label="Back to top">
        <i className="bi bi-arrow-up" aria-hidden="true"></i>
      </a>
    </div>
  );
}

export default Footer;
