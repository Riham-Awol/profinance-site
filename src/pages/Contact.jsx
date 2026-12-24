import { useState } from "react"
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, User, MessageSquare, Calendar, ArrowRight } from "lucide-react"
import { useSearchParams } from "react-router-dom"
import { company, serviceNames } from "../data/company"
import "./Contact.css"

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: [company.phone, "+1 (555) 987-6543"],
    description: "Call us during business hours",
  },
  {
    icon: Mail,
    title: "Email",
    details: [company.email, company.supportEmail],
    description: "We'll respond within 24 hours",
  },
  {
    icon: MapPin,
    title: "Office",
    details: company.addressLines,
    description: "Visit us for in-person consultation",
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 10:00 AM - 4:00 PM"],
    description: "Closed on Sundays and holidays",
  },
]

const serviceOptions = [...serviceNames, "General Inquiry"]

const emptyForm = { name: "", email: "", phone: "", service: "", message: "" }

export default function Contact() {
  const [searchParams] = useSearchParams()
  const [formData, setFormData] = useState(() => {
    const service = searchParams.get("service")
    return { ...emptyForm, service: serviceOptions.includes(service) ? service : "" }
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitted(true)
    setFormData(emptyForm)
  }

  if (isSubmitted) {
    return (
      <div className="contact-container">
        <section className="contact-success">
          <div className="container">
            <div className="success-content">
              <div className="success-icon">
                <CheckCircle size={64} />
              </div>
              <h1 className="success-title">Thank You!</h1>
              <p className="success-message">
                This is a demo website, so your message was not sent or stored.
              </p>
              <button className="success-button" onClick={() => setIsSubmitted(false)}>
                Send Another Message
              </button>
            </div>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="contact-container">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-background">
          <div className="contact-hero-overlay"></div>
        </div>
        <div className="container">
          <div className="contact-hero-content">
            <h1 className="contact-hero-title">
              Contact <span className="title-highlight">Us</span>
            </h1>
            <p className="contact-hero-description">
              Ready to take control of your financial future? Get in touch with our expert team for personalized
              financial solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="contact-info-section">
        <div className="container">
          <div className="contact-info-grid">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon
              return (
                <div key={index} className="contact-info-card" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="contact-info-icon">
                    <IconComponent size={32} />
                  </div>
                  <h3 className="contact-info-title">{info.title}</h3>
                  <div className="contact-info-details">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="contact-info-detail">
                        {detail}
                      </p>
                    ))}
                  </div>
                  <p className="contact-info-description">{info.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="contact-form-section">
        <div className="container">
          <div className="contact-form-grid">
            {/* Contact Form */}
            <div className="contact-form-container">
              <div className="form-header">
                <h2 className="form-title">
                  Send Us a <span className="title-highlight">Message</span>
                </h2>
                <p className="form-description">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      <User size={16} />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`form-input ${errors.name ? "form-input-error" : ""}`}
                      placeholder="Enter your full name"
                    />
                    {errors.name && (
                      <span id="name-error" className="form-error" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      <Mail size={16} />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`form-input ${errors.email ? "form-input-error" : ""}`}
                      placeholder="Enter your email address"
                    />
                    {errors.email && (
                      <span id="email-error" className="form-error" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">
                      <Phone size={16} />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="service" className="form-label">
                      <Calendar size={16} />
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="form-select"
                    >
                      <option value="">Select a service</option>
                      {serviceOptions.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    <MessageSquare size={16} />
                    Message *
                  </label>
                  <textarea
                    id="message"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    className={`form-textarea ${errors.message ? "form-input-error" : ""}`}
                    placeholder="Tell us about your needs and how we can help you..."
                  ></textarea>
                  {errors.message && (
                      <span id="message-error" className="form-error" role="alert">
                        {errors.message}
                      </span>
                    )}
                </div>

                <button type="submit" className="form-submit-button">
                  Send Message
                  <Send size={16} />
                </button>
              </form>
            </div>

            {/* Map & Additional Info */}
            <div className="contact-map-container">
              <div className="map-placeholder">
                <div className="map-content">
                  <MapPin size={48} />
                  <h3>Visit Our Office</h3>
                  <p>
                    {company.addressLines[0]}
                    <br />
                    {company.addressLines[1]}
                  </p>
                  <a href={company.mapUrl} target="_blank" rel="noopener noreferrer" className="map-button">
                    Get Directions
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>

              <div className="additional-info">
                <h3 className="additional-info-title">Need Immediate Help?</h3>
                <p className="additional-info-description">
                  For urgent matters or immediate assistance, don't hesitate to call us directly.
                </p>
                <div className="quick-contact">
                  <a href={company.phoneHref} className="quick-contact-button phone-button">
                    <Phone size={20} />
                    Call Now
                  </a>
                  <a href={`mailto:${company.email}`} className="quick-contact-button email-button">
                    <Mail size={20} />
                    Email Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="contact-faq-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Frequently Asked <span className="title-highlight">Questions</span>
            </h2>
            <p className="section-description">Quick answers to common questions about our services</p>
          </div>

          <div className="faq-grid">
            <div className="faq-item">
              <h3 className="faq-question">How quickly can you respond to my inquiry?</h3>
              <p className="faq-answer">
                We typically respond to all inquiries within 24 hours during business days. For urgent matters, please
                call us directly.
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">Do you offer free consultations?</h3>
              <p className="faq-answer">
                Yes, we offer a complimentary 30-minute consultation to discuss your needs and how we can help you
                achieve your financial goals.
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">What information should I prepare for our meeting?</h3>
              <p className="faq-answer">
                Please bring relevant financial documents, tax returns, and any specific questions or concerns you'd
                like to discuss during our consultation.
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">Do you work with businesses of all sizes?</h3>
              <p className="faq-answer">
                We work with individuals, small businesses, and large corporations, tailoring our services to meet your
                specific needs and budget.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
