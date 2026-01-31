import React from 'react'
import { Link } from 'react-router-dom'
import team1 from '../assets/img/team-1.jpg'
import team2 from '../assets/img/team-2.jpg'
import team3 from '../assets/img/team-3.jpg'

const TEAM = [
  { img: team1, delay: '0.1s' },
  { img: team2, delay: '0.3s' },
  { img: team3, delay: '0.5s' },
  { img: team1, delay: '0.1s' },
  { img: team2, delay: '0.3s' },
  { img: team3, delay: '0.5s' },
]

function Team() {
  return (
    <>
      <div className="container-fluid py-5 page-header position-relative mb-5">
        <div className="container py-5">
          <h1 className="display-2 text-white animated slideInDown mb-4">Teachers</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/">Pages</Link></li>
              <li className="breadcrumb-item text-white active" aria-current="page">Teachers</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container-fluid py-5">
        <div className="container">
          <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{ maxWidth: '600px' }}>
            <h1 className="mb-3">Popular Teachers</h1>
            <p>Eirmod sed ipsum dolor sit rebum labore magna erat. Tempor ut dolore lorem kasd vero ipsum sit
              eirmod sit. Ipsum diam justo sed rebum vero dolor duo.</p>
          </div>
          <div className="row g-4">
            {TEAM.map((member, i) => (
              <div key={i} className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay={member.delay}>
                <div className="team-item position-relative">
                  <img className="img-fluid rounded-circle w-75" src={member.img} alt="" />
                  <div className="team-text">
                    <h3>Full Name</h3>
                    <p>Designation</p>
                    <div className="d-flex align-items-center">
                      <a className="btn btn-square btn-primary mx-1" href="#"><i className="fab fa-facebook-f"></i></a>
                      <a className="btn btn-square btn-primary mx-1" href="#"><i className="fab fa-twitter"></i></a>
                      <a className="btn btn-square btn-primary mx-1" href="#"><i className="fab fa-instagram"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Team
