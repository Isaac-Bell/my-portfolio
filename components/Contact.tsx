import React from 'react'
import ContactForm from './ContactForm'
import ContactInfo from './ContactInfo'

const Contact: React.FC = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container-wide">
        <div className="contact-intro">
          <p className="eyebrow">Let&apos;s build something useful</p>
          <h2>Have a role, project or product problem worth solving?</h2>
          <p>
            I&apos;m open to remote full-stack, product engineering, technical
            product and software implementation opportunities with teams across
            New Zealand and Australia.
          </p>
        </div>

        <div className="contact-grid">
          <ContactInfo />
          <div className="contact-form-wrap">
            <div className="form-header">
              <span>NEW MESSAGE</span>
              <span className="status-indicator">
                <i aria-hidden="true" /> AVAILABLE
              </span>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
