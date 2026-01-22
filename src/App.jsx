import React, { useState, useEffect } from 'react'
import { 
  FiMapPin, 
  FiNavigation, 
  FiCheckCircle, 
  FiAlertCircle,
  FiStar,
  FiChevronLeft,
  FiChevronRight,
  FiMenu,
  FiX
} from 'react-icons/fi'
import './App.css'

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute('data-section-id') || entry.target.id
            if (sectionId) {
              setIsVisible((prev) => ({
                ...prev,
                [sectionId]: true
              }))
            }
          }
        })
      },
      { threshold: 0.1 }
    )

    const sections = document.querySelectorAll('[data-section]')
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const screenshots = [
    { id: 1, title: 'Map View', description: 'See available parking spots in real-time',image:'../images/IMG_9241.PNG' },
    { id: 2, title: 'Navigation', description: 'Get turn-by-turn directions to your spot', image:'../images/IMG_9245.PNG'  },
    { id: 3, title: 'Report Spot', description: 'Help the community by reporting new spots', image:'../images/IMG_9242.PNG' },
    { id: 4, title: 'Confirm Arrival', description: 'Verify your parking spot availability',image:'../images/IMG_9243.PNG'  },
    { id: 5, title: 'profile', description: 'Track your parking history and favorites',image:'../images/IMG_9244.PNG'  },
    { id: 5, title: 'About', description: 'Track your parking history and favorites',image:'../images/IMG_9244.PNG'  },
    { id: 5, title: 'About', description: 'Track your parking history and favorites',image:'../images/IMG_9244.PNG'  }
  ]

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Daily Commuter',
      image: '👩',
      rating: 5,
      text: 'fndParking has saved me so much time! I used to circle blocks for 20 minutes, now I find a spot in under 2 minutes.'
    },
    {
      name: 'Michael Chen',
      role: 'Delivery Driver',
      image: '👨',
      rating: 5,
      text: 'As a delivery driver, every minute counts. This app is a game-changer for finding quick parking spots.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'City Visitor',
      image: '👩',
      rating: 5,
      text: 'Visiting a new city was stressful until I found fndParking. The community is so helpful and the spots are accurate!'
    },
    {
      name: 'David Park',
      role: 'Urban Driver',
      image: '👨',
      rating: 5,
      text: 'The real-time updates are incredible. I love how the community verifies spots - it makes the app so reliable.'
    }
  ]

  const faqs = [
    {
      question: 'How accurate are the parking spots?',
      answer: 'Our community-driven verification system ensures high accuracy. Users report and confirm spots in real-time, and our fraud prevention system filters out inaccurate information. We maintain a 95% accuracy rate.'
    },
    {
      question: 'Is it free to use?',
      answer: 'Yes! fndParking is completely free to download and use. We believe everyone should have access to stress-free parking.'
    },
    {
      question: 'How does fraud reporting work?',
      answer: 'If you find a spot that\'s inaccurate or no longer available, simply tap the report button. Our system tracks multiple reports and removes fraudulent spots automatically. Verified users help maintain accuracy.'
    },
    {
      question: 'Can I use it in my city?',
      answer: 'fndParking is available in 50+ cities and growing! Check the app store to see if your city is covered. If not, you can request it, and we\'ll prioritize cities with high demand.'
    },
    {
      question: 'Does it work offline?',
      answer: 'Yes! fndParking includes offline map access, so you can view previously loaded parking spots even without an internet connection. Real-time updates require connectivity.'
    },
    {
      question: 'Can I save favorite parking spots?',
      answer: 'Absolutely! You can save your favorite parking spots for quick access. Set reminders for parking time limits and get notified when spots become available near your favorites.'
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % screenshots.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + screenshots.length) % screenshots.length)
  }

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <FiMapPin className="logo-icon" />
            <span className="logo-text">fndParking</span>
          </div>
          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#features" onClick={() => setIsMenuOpen(false)}>Features</a></li>
            <li><a href="#how-it-works" onClick={() => setIsMenuOpen(false)}>How It Works</a></li>
            <li><a href="#testimonials" onClick={() => setIsMenuOpen(false)}>Testimonials</a></li>
            <li><a href="#faq" onClick={() => setIsMenuOpen(false)}>FAQ</a></li>
            <li>
              <button className="btn-primary nav-cta" onClick={() => setIsMenuOpen(false)}>
                Download Free
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" data-section data-section-id="hero">
        <div className="hero-container">
          <div className={`hero-content ${isVisible.hero ? 'fade-in' : ''}`}>
            <div className="hero-text">
              <div className="logo-large">
                <FiMapPin className="logo-icon-large" />
                <h1 className="app-name">fndParking</h1>
              </div>
              <p className="tagline">Find Parking in Seconds, Not Minutes</p>
              <p className="subheadline">Real-time parking availability powered by community</p>
              <div className="hero-buttons">
                <button className="btn-app-store" aria-label="Download on App Store">
                  <span className="btn-text">Download on App Store</span>
                </button>
                <button className="btn-google-play" aria-label="Get it on Google Play">
                  <span className="btn-text">Get it on Google Play</span>
                </button>
              </div>
            </div>
            <div className="hero-image">
              <div className="phone-mockup">
                <div className="phone-screen">
                  <img 
                    src="../images/IMG_9253.PNG" 
                    alt="fndParking app showing available parking spots on map"
                    className="phone-app-image"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="problem-section" data-section data-section-id="problem" id="problem">
        <div className="section">
          <div className={`problem-content ${isVisible.problem ? 'slide-up' : ''}`}>
            <div className="problem-visual">
              <div className="stressed-driver">😤</div>
            </div>
            <div className="problem-text">
              <h2 className="section-title">Tired of Circling for Parking?</h2>
              <div className="stat-box">
                <div className="stat-number">17</div>
                <div className="stat-label">hours per year wasted searching for parking</div>
              </div>
              <div className="pain-points">
                <div className="pain-point">
                  <span className="pain-icon">⏰</span>
                  <span>Wasted time circling blocks</span>
                </div>
                <div className="pain-point">
                  <span className="pain-icon">😫</span>
                  <span>Frustration and stress</span>
                </div>
                <div className="pain-point">
                  <span className="pain-icon">💰</span>
                  <span>Extra fuel costs</span>
                </div>
                <div className="pain-point">
                  <span className="pain-icon">🚗</span>
                  <span>Missing appointments</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works" data-section data-section-id="how-it-works" id="how-it-works">
        <div className="section">
          <h2 className="section-title center">How It Works</h2>
          <p className="section-subtitle center">Three simple steps to stress-free parking</p>
          <div className="steps-container">
            <div className={`step ${isVisible.howItWorks ? 'fade-in' : ''}`}>
              <div className="step-number">1</div>
              <div className="step-icon">
                <FiMapPin />
              </div>
              <h3 className="step-title">Open App, See Available Spots</h3>
              <p className="step-description">Launch fndParking and instantly see all available parking spots near you on an interactive map.</p>
            </div>
            <div className={`step ${isVisible.howItWorks ? 'fade-in' : ''}`}>
              <div className="step-number">2</div>
              <div className="step-icon">
                <FiNavigation />
              </div>
              <h3 className="step-title">Select Spot, Get Directions</h3>
              <p className="step-description">Tap on any available spot to get turn-by-turn navigation. Real-time updates ensure the spot is still available.</p>
            </div>
            <div className={`step ${isVisible.howItWorks ? 'fade-in' : ''}`}>
              <div className="step-number">3</div>
              <div className="step-icon">
                <FiCheckCircle />
              </div>
              <h3 className="step-title">Park & Confirm Availability</h3>
              <p className="step-description">Once you arrive, confirm the spot's availability to help other drivers. Build your community reputation!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="features-section" data-section data-section-id="features" id="features">
        <div className="section">
          <h2 className="section-title center">Key Features</h2>
          <p className="section-subtitle center">Everything you need for effortless parking</p>
          <div className="features-grid">
            <div className={`feature-card ${isVisible.features ? 'fade-in' : ''}`}>
              <div className="feature-icon">
                <FiMapPin />
              </div>
              <h3 className="feature-title">Live Map Integration</h3>
              <p className="feature-description">Real-time map showing all available parking spots with instant updates as spots are taken or become available.</p>
            </div>
            <div className={`feature-card ${isVisible.features ? 'fade-in' : ''}`}>
              <div className="feature-icon">
                <FiNavigation />
              </div>
              <h3 className="feature-title">Real-time Navigation</h3>
              <p className="feature-description">Seamless integration with your preferred navigation app for turn-by-turn directions to your chosen spot.</p>
            </div>
            <div className={`feature-card ${isVisible.features ? 'fade-in' : ''}`}>
              <div className="feature-icon">
                <FiMapPin />
              </div>
              <h3 className="feature-title">Spot Reporting</h3>
              <p className="feature-description">Help the community by reporting new parking spots. Earn reputation points and help others find parking faster.</p>
            </div>
            <div className={`feature-card ${isVisible.features ? 'fade-in' : ''}`}>
              <div className="feature-icon">
                <FiCheckCircle />
              </div>
              <h3 className="feature-title">Community Verification</h3>
              <p className="feature-description">Multiple users verify spots for accuracy. The more confirmations, the more reliable the spot information.</p>
            </div>
            <div className={`feature-card ${isVisible.features ? 'fade-in' : ''}`}>
              <div className="feature-icon">
                <FiAlertCircle />
              </div>
              <h3 className="feature-title">Fraud Reporting System</h3>
              <p className="feature-description">Report inaccurate or fraudulent spots. Our system automatically removes spots with multiple reports to maintain accuracy.</p>
            </div>
            <div className={`feature-card ${isVisible.features ? 'fade-in' : ''}`}>
              <div className="feature-icon">
                <FiMapPin />
              </div>
              <h3 className="feature-title">Parking History</h3>
              <p className="feature-description">Track your parking history, save favorite spots, and get reminders for time-limited parking areas.</p>
            </div>
          </div>
        </div>
      </section>

      {/* App Screenshots */}
      <section className="screenshots-section" data-section data-section-id="screenshots" id="screenshots">
        <div className="section">
          <h2 className="section-title center">See fndParking in Action</h2>
          <p className="section-subtitle center">Beautiful, intuitive interface designed for speed</p>
          <div className="carousel-container">
            <button 
              className="carousel-btn prev" 
              onClick={prevSlide}
              aria-label="Previous screenshot"
            >
              <FiChevronLeft />
            </button>
            <div className="carousel">
              <div 
                className="carousel-track"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {screenshots.map((screenshot) => (
                  <div key={screenshot.id} className="carousel-slide">
                    <div className="screenshot-mockup">
                          <div className="phone-screen">
                  <img 
                    src={screenshot.image}
                    alt="fndParking app showing available parking spots on map"
                    className="phone-app-image"
                  />
                </div>
                      <div className="screenshot-info">
                        <h3>{screenshot.title}</h3>
                        <p>{screenshot.description}</p>
                      </div>
                    </div>

                 
                  </div>
                ))}
              </div>
            </div>
            <button 
              className="carousel-btn next" 
              onClick={nextSlide}
              aria-label="Next screenshot"
            >
              <FiChevronRight />
            </button>
          </div>
          <div className="carousel-dots">
            {screenshots.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to screenshot ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section" data-section data-section-id="testimonials" id="testimonials">
        <div className="section">
          <h2 className="section-title center">What Our Users Say</h2>
          <p className="section-subtitle center">Join thousands of happy drivers</p>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className={`testimonial-card ${isVisible.testimonials ? 'fade-in' : ''}`}>
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar key={i} className="star-icon" fill="#FFD700" />
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.image}</div>
                  <div className="author-info">
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-role">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats-section" data-section data-section-id="stats" id="stats">
        <div className="section">
          <div className="stats-container">
            <div className={`stat-item ${isVisible.stats ? 'count-up' : ''}`}>
              <div className="stat-value">10,000+</div>
              <div className="stat-label">Parking Spots Verified</div>
            </div>
            <div className={`stat-item ${isVisible.stats ? 'count-up' : ''}`}>
              <div className="stat-value">15 min</div>
              <div className="stat-label">Average Time Saved</div>
            </div>
            <div className={`stat-item ${isVisible.stats ? 'count-up' : ''}`}>
              <div className="stat-value">95%</div>
              <div className="stat-label">User Satisfaction</div>
            </div>
            <div className={`stat-item ${isVisible.stats ? 'count-up' : ''}`}>
              <div className="stat-value">50+</div>
              <div className="stat-label">Cities Covered</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section" data-section data-section-id="faq" id="faq">
        <div className="section">
          <h2 className="section-title center">Frequently Asked Questions</h2>
          <div className="faq-container">
            {faqs.map((faq, index) => (
              <FAQItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* Download CTA */}
      <section className="download-cta" data-section data-section-id="cta" id="download">
        <div className="section">
          <div className={`cta-content ${isVisible.cta ? 'fade-in' : ''}`}>
            <h2 className="cta-title">Start Finding Parking Today</h2>
            <p className="cta-subtitle">Join thousands of drivers saving time and reducing stress</p>
            <div className="cta-buttons">
              <button className="btn-app-store large" aria-label="Download on App Store">
                <span className="btn-text">Download on App Store</span>
              </button>
              <button className="btn-google-play large" aria-label="Get it on Google Play">
                <span className="btn-text">Get it on Google Play</span>
              </button>
            </div>
            <div className="qr-code-placeholder">
              <div className="qr-code">
                <p>Scan to download</p>
                <div className="qr-grid"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="section">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <FiMapPin className="logo-icon" />
                <span className="logo-text">fndParking</span>
              </div>
              <p className="footer-tagline">We make parking painless for everyone</p>
            </div>
            <div className="footer-section">
              <h4 className="footer-title">Company</h4>
              <ul className="footer-links">
                <li><a href="#about">About Us</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#blog">Blog</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4 className="footer-title">Legal</h4>
              <ul className="footer-links">
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#terms">Terms of Service</a></li>
                <li><a href="#cookies">Cookie Policy</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4 className="footer-title">Stay Updated</h4>
              <div className="newsletter">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="newsletter-input"
                  aria-label="Email address for newsletter"
                />
                <button className="btn-primary newsletter-btn">Subscribe</button>
              </div>
              <div className="social-links">
                <a href="#" aria-label="Facebook" className="social-link">📘</a>
                <a href="#" aria-label="Twitter" className="social-link">🐦</a>
                <a href="#" aria-label="Instagram" className="social-link">📷</a>
                <a href="#" aria-label="LinkedIn" className="social-link">💼</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 fndParking. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="faq-item">
      <button 
        className="faq-question" 
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${question}`}
      >
        <span>{question}</span>
        <span className={`faq-icon ${isOpen ? 'open' : ''}`}>+</span>
      </button>
      <div 
        id={`faq-answer-${question}`}
        className={`faq-answer ${isOpen ? 'open' : ''}`}
        aria-hidden={!isOpen}
      >
        <p>{answer}</p>
      </div>
    </div>
  )
}

export default App
