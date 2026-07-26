import React, { useState } from 'react'

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<{
    type: 'success' | 'error'
    message: string
  } | null>(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setStatus(null)

    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'All fields are required.' })
      setLoading(false)
      return
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const result = await response.json()
      if (response.ok) {
        setStatus({
          type: 'success',
          message:
            result.message +
            ' Thanks for getting in touch. I look forward to speaking with you soon!',
        })
        setFormData({ name: '', email: '', message: '' })
      } else {
        setStatus({ type: 'error', message: result.message })
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Something went wrong. Please try again.',
      })
    }

    setLoading(false)
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label
            htmlFor="name"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            required
          />
        </div>

        <div className="form-field">
          <label
            htmlFor="email"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            required
          />
        </div>

        <div className="form-field">
          <label
            htmlFor="message"
          >
            Message
          </label>
          <textarea
            id="message"
            rows={6}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell me a little about the opportunity..."
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="button button-primary form-submit"
          disabled={loading}
        >
          {loading ? 'Sending...' : 'Send message'}
          {!loading && <span aria-hidden="true">→</span>}
        </button>

        {status && (
          <p
            className={`form-status form-status-${status.type}`}
            role="status"
            aria-live="polite"
          >
            {status.message}
          </p>
        )}
      </form>
  )
}

export default ContactForm
