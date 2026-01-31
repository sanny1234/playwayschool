import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import appointmentImg from '../assets/img/appointment.jpg'

const RECIPIENT_EMAIL = 'tiwarisanny93@gmail.com'

function Appointment() {
  const [form, setForm] = useState({
    guardianName: '',
    guardianEmail: '',
    childName: '',
    childAge: '',
    message: '',
  })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [usedMailto, setUsedMailto] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSent(false)
    setUsedMailto(false)

    const formId = (import.meta.env.VITE_FORMSPREE_FORM_ID || '').trim()
    const useFormspree = formId && formId !== 'your_formspree_form_id'

    if (useFormspree) {
      setSending(true)
      try {
        const res = await fetch(`https://formspree.io/f/${formId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            guardian_name: form.guardianName,
            guardian_email: form.guardianEmail,
            child_name: form.childName,
            child_age: form.childAge,
            message: form.message,
            _subject: `Appointment – ${form.guardianName}`,
          }),
        })
        if (!res.ok) throw new Error('Send failed')
        setSent(true)
        setForm({ guardianName: '', guardianEmail: '', childName: '', childAge: '', message: '' })
      } catch (err) {
        setError('Could not send. Please try again or contact us at ' + RECIPIENT_EMAIL)
      } finally {
        setSending(false)
      }
      return
    }

    // Fallback: open email to tiwarisanny93@gmail.com so mail can be sent
    const subject = `Appointment Request – ${form.guardianName}`
    const body = [
      `Guardian Name: ${form.guardianName}`,
      `Guardian Email: ${form.guardianEmail}`,
      `Child Name: ${form.childName}`,
      `Child Age: ${form.childAge}`,
      '',
      `Message: ${form.message}`,
    ].join('\n')
    const mailtoLink = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    const a = document.createElement('a')
    a.href = mailtoLink
    a.rel = 'noopener noreferrer'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    setUsedMailto(true)
    setSent(true)
    setForm({ guardianName: '', guardianEmail: '', childName: '', childAge: '', message: '' })
  }

  return (
    <>
      <div className="container-fluid py-5 page-header position-relative mb-5">
        <div className="container py-5">
          <h1 className="display-2 text-white animated slideInDown mb-4">Make Appointment</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/">Pages</Link></li>
              <li className="breadcrumb-item text-white active" aria-current="page">Make Appointment</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container-fluid py-5">
        <div className="container">
          <div className="bg-light rounded">
            <div className="row g-0">
              <div className="col-lg-6 wow fadeIn" data-wow-delay="0.1s">
                <div className="h-100 d-flex flex-column justify-content-center p-5">
                  <h1 className="mb-4">Make Appointment</h1>

                  {sent && (
                    <div className="alert alert-success mb-4" role="alert">
                      {usedMailto
                        ? 'Your email app opened. Click Send to send your request to ' + RECIPIENT_EMAIL + '.'
                        : 'Thank you! Your appointment request has been sent. We will contact you soon.'}
                    </div>
                  )}
                  {error && (
                    <div className="alert alert-danger mb-4" role="alert">
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-sm-6">
                        <div className="form-floating">
                          <input
                            type="text"
                            className="form-control border-0"
                            id="gname"
                            name="guardianName"
                            placeholder="Guardian Name"
                            value={form.guardianName}
                            onChange={handleChange}
                            required
                          />
                          <label htmlFor="gname">Guardian Name</label>
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="form-floating">
                          <input
                            type="email"
                            className="form-control border-0"
                            id="gmail"
                            name="guardianEmail"
                            placeholder="Guardian Email"
                            value={form.guardianEmail}
                            onChange={handleChange}
                            required
                          />
                          <label htmlFor="gmail">Guardian Email</label>
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="form-floating">
                          <input
                            type="text"
                            className="form-control border-0"
                            id="cname"
                            name="childName"
                            placeholder="Child Name"
                            value={form.childName}
                            onChange={handleChange}
                            required
                          />
                          <label htmlFor="cname">Child Name</label>
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="form-floating">
                          <input
                            type="text"
                            className="form-control border-0"
                            id="cage"
                            name="childAge"
                            placeholder="Child Age"
                            value={form.childAge}
                            onChange={handleChange}
                            required
                          />
                          <label htmlFor="cage">Child Age</label>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="form-floating">
                          <textarea
                            className="form-control border-0"
                            placeholder="Leave a message here"
                            id="message"
                            name="message"
                            style={{ height: '100px' }}
                            value={form.message}
                            onChange={handleChange}
                          />
                          <label htmlFor="message">Message</label>
                        </div>
                      </div>
                      <div className="col-12">
                        <button
                          className="btn btn-primary w-100 py-3"
                          type="submit"
                          disabled={sending}
                        >
                          {sending ? 'Sending...' : 'Submit'}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
              <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s" style={{ minHeight: '400px' }}>
                <div className="position-relative h-100">
                  <img className="position-absolute w-100 h-100 rounded" src={appointmentImg} style={{ objectFit: 'cover' }} alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Appointment
