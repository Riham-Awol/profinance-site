import { DollarSign, TrendingUp, FileText, ArrowRight, CheckCircle } from "lucide-react"
import { Link } from "react-router-dom"
import "./Home.css"

const servicesData = [
  {
    icon: DollarSign,
    title: "Financial Planning",
    description: "Tailored financial plans to help you reach your goals and secure your future.",
  },
  {
    icon: TrendingUp,
    title: "Investment Advice",
    description: "Smart investment strategies to grow your wealth with calculated risks.",
  },
  {
    icon: FileText,
    title: "Tax Consulting",
    description: "Maximize deductions and ensure compliance with tax regulations.",
  },
]

const features = ["Expert financial advisors", "Personalized solutions", "24/7 customer support", "Proven track record"]

export default function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>

        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="hero-title-highlight">ProFinance</span>
          </h1>

          <p className="hero-description">
            We provide expert accounting solutions and financial guidance for individuals and businesses to achieve
            their financial goals.
          </p>

          <div className="hero-buttons">
            <Link to="/services" className="btn-primary">
              View Our Services
              <ArrowRight className="btn-icon" />
            </Link>

            <Link to="/contact" className="btn-secondary">
              Get Free Consultation
            </Link>
          </div>
        </div>

        <div className="floating-element floating-element-1"></div>
        <div className="floating-element floating-element-2"></div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Our <span className="title-highlight">Services</span>
            </h2>
            <p className="section-description">
              Comprehensive financial solutions tailored to your unique needs and goals
            </p>
          </div>

          <div className="services-grid">
            {servicesData.map((service, index) => {
              const IconComponent = service.icon
              return (
                <div key={index} className="service-card" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="service-icon">
                    <IconComponent size={32} />
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="home-why-choose-section">
        <div className="container">
          <div className="home-why-choose-grid">
            <div className="home-why-choose-content">
              <h3 className="home-why-choose-title">
                Why Choose <span className="title-highlight">ProFinance?</span>
              </h3>
              <p className="home-why-choose-description">
                We combine professional expertise with personalized care to deliver solutions that work specifically for
                you and your unique financial situation.
              </p>

              <div className="home-features-list">
                {features.map((feature, index) => (
                  <div key={index} className="home-feature-item" style={{ animationDelay: `${index * 0.1}s` }}>
                    <CheckCircle className="home-feature-icon" size={24} />
                    <span className="home-feature-text">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="stats-card">
              <div className="stats-content">
                <div className="main-stat">
                  <div className="stat-number">15+</div>
                  <div className="stat-label">Years of Experience</div>
                </div>

                <div className="stats-grid">
                  <div className="stat-item">
                    <div className="stat-value">500+</div>
                    <div className="stat-desc">Happy Clients</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-value">98%</div>
                    <div className="stat-desc">Success Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h3 className="cta-title">Ready to Transform Your Financial Future?</h3>
            <p className="cta-description">
              Get started today with a free consultation and discover how we can help you achieve your financial goals.
            </p>

            <Link to="/contact" className="cta-button">
              Schedule Free Consultation
              <ArrowRight className="btn-icon" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
