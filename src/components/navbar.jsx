import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-white navbar-light sticky-top px-4 px-lg-5 py-lg-0">
        <Link to="/" className="navbar-brand">
          <h1 className="m-0 text-primary"><i className="fa fa-book-reader me-3"></i>Kider</h1>
        </Link>
        <button type="button" className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarCollapse">
          <div className="navbar-nav mx-auto">
            <NavLink to="/" className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`} end>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}>About Us</NavLink>
            <NavLink to="/classes" className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}>Classes</NavLink>
            <div className="nav-item dropdown">
              <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Pages</a>
              <div className="dropdown-menu rounded-0 rounded-bottom border-0 shadow-sm m-0">
                <Link to="/team" className="dropdown-item">Popular Teachers</Link>
                <Link to="/calltoaction" className="dropdown-item">Become A Teacher</Link>
                <Link to="/appointment" className="dropdown-item">Make Appointment</Link>
              </div>
            </div>
            <NavLink to="/contact" className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}>Contact Us</NavLink>
          </div>
          <a href="https://htmlcodex.com/downloading/?item=2270" className="btn btn-primary rounded-pill px-3 d-none d-lg-block">Buy Pro Version<i className="fa fa-arrow-right ms-3"></i></a>
        </div>
      </nav>
    </>
  )
}

export default Navbar
