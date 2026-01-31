import React from 'react'
import { Link } from 'react-router-dom'
import classes1 from '../assets/img/classes-1.jpg'
import classes2 from '../assets/img/classes-2.jpg'
import classes3 from '../assets/img/classes-3.jpg'
import classes4 from '../assets/img/classes-4.jpg'
import classes5 from '../assets/img/classes-5.jpg'
import classes6 from '../assets/img/classes-6.jpg'
import userImg from '../assets/img/user.jpg'

const CLASSES = [
  { img: classes1, title: 'Art & Drawing', delay: '0.1s' },
  { img: classes2, title: 'Color Management', delay: '0.3s' },
  { img: classes3, title: 'Athletic & Dance', delay: '0.5s' },
  { img: classes4, title: 'Language & Speaking', delay: '0.1s' },
  { img: classes5, title: 'Religion & History', delay: '0.3s' },
  { img: classes6, title: 'General Knowledge', delay: '0.5s' },
]

function Classes() {
  return (
    <>
      <div className="container-fluid py-5 page-header position-relative mb-5">
        <div className="container py-5">
          <h1 className="display-2 text-white animated slideInDown mb-4">Classes</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/">Pages</Link></li>
              <li className="breadcrumb-item text-white active" aria-current="page">Classes</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container-fluid py-5">
        <div className="container">
          <div className="text-center mx-auto mb-5 wow fadeInUp" data-wow-delay="0.1s" style={{ maxWidth: '600px' }}>
            <h1 className="mb-3">School Classes</h1>
            <p>Eirmod sed ipsum dolor sit rebum labore magna erat. Tempor ut dolore lorem kasd vero ipsum sit eirmod sit. Ipsum diam justo sed rebum vero dolor duo.</p>
          </div>
          <div className="row g-4">
            {CLASSES.map((item, i) => (
              <div key={i} className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay={item.delay}>
                <div className="classes-item">
                  <div className="bg-light rounded-circle w-75 mx-auto p-3">
                    <img className="img-fluid rounded-circle" src={item.img} alt="" />
                  </div>
                  <div className="bg-light rounded p-4 pt-5 mt-n5">
                    <a className="d-block text-center h3 mt-3 mb-4" href="#">{item.title}</a>
                    <div className="d-flex align-items-center justify-content-between mb-4">
                      <div className="d-flex align-items-center">
                        <img className="rounded-circle flex-shrink-0" src={userImg} alt="" style={{ width: '45px', height: '45px' }} />
                        <div className="ms-3">
                          <h6 className="text-primary mb-1">Jhon Doe</h6>
                          <small>Teacher</small>
                        </div>
                      </div>
                      <span className="bg-primary text-white rounded-pill py-2 px-3">$99</span>
                    </div>
                    <div className="row g-1">
                      <div className="col-4">
                        <div className="border-top border-3 border-primary pt-2">
                          <h6 className="text-primary mb-1">Age:</h6>
                          <small>3-5 Years</small>
                        </div>
                      </div>
                      <div className="col-4">
                        <div className="border-top border-3 border-success pt-2">
                          <h6 className="text-success mb-1">Time:</h6>
                          <small>9-10 AM</small>
                        </div>
                      </div>
                      <div className="col-4">
                        <div className="border-top border-3 border-warning pt-2">
                          <h6 className="text-warning mb-1">Capacity:</h6>
                          <small>30 Kids</small>
                        </div>
                      </div>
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

export default Classes
