import React, { useState } from 'react';

export default function BrobotLanding() {
  const [activeRobot, setActiveRobot] = useState(0);

  const robots = [
    {
      name: "RetailBot",
      role: "Shop Assistant",
      desc: "Perfect for retail stores and customer service",
      icon: "🛒"
    },
    {
      name: "GuardBot",
      role: "Security Guard",
      desc: "24/7 surveillance and security monitoring",
      icon: "🛡️"
    },
    {
      name: "ServiceBot",
      role: "General Helper",
      desc: "Multi-purpose assistant for various tasks",
      icon: "⚙️"
    }
  ];

  return (
    <div className="app">
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          line-height: 1.6;
          color: #333;
        }

        .app {
          min-height: 100vh;
        }

        /* Header */
        .header {
          background: #1a1a2e;
          color: white;
          padding: 1rem 5%;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto;
        }

        .logo {
          font-size: 1.8rem;
          font-weight: bold;
          color: #00d4ff;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
          list-style: none;
        }

        .nav-links a {
          color: white;
          text-decoration: none;
          transition: color 0.3s;
        }

        .nav-links a:hover {
          color: #00d4ff;
        }

        /* Hero Section */
        .hero {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          color: white;
          padding: 6rem 5% 4rem;
          text-align: center;
        }

        .hero h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
          color: #00d4ff;
        }

        .hero p {
          font-size: 1.3rem;
          margin-bottom: 2rem;
          color: #e0e0e0;
        }

        .cta-btn {
          background: #00d4ff;
          color: #1a1a2e;
          padding: 1rem 2.5rem;
          border: none;
          border-radius: 5px;
          font-size: 1.1rem;
          font-weight: bold;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0,212,255,0.4);
        }

        /* About Section */
        .about {
          padding: 4rem 5%;
          background: #f5f5f5;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .section-title {
          text-align: center;
          font-size: 2.5rem;
          margin-bottom: 3rem;
          color: #1a1a2e;
        }

        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: center;
        }

        .about-text h3 {
          font-size: 1.8rem;
          margin-bottom: 1rem;
          color: #00d4ff;
        }

        .about-text p {
          font-size: 1.1rem;
          color: #555;
          margin-bottom: 1rem;
        }

        .about-image {
          text-align: center;
          font-size: 10rem;
        }

        /* Robots Section */
        .robots {
          padding: 4rem 5%;
          background: white;
        }

        .robot-tabs {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
        }

        .tab-btn {
          padding: 0.8rem 2rem;
          border: 2px solid #00d4ff;
          background: white;
          color: #1a1a2e;
          border-radius: 5px;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 600;
          transition: all 0.3s;
        }

        .tab-btn.active {
          background: #00d4ff;
          color: white;
        }

        .tab-btn:hover {
          background: #00d4ff;
          color: white;
        }

        .robot-display {
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
          padding: 3rem;
          background: #f9f9f9;
          border-radius: 10px;
        }

        .robot-icon {
          font-size: 6rem;
          margin-bottom: 1.5rem;
        }

        .robot-display h3 {
          font-size: 2rem;
          color: #1a1a2e;
          margin-bottom: 0.5rem;
        }

        .robot-display h4 {
          font-size: 1.3rem;
          color: #00d4ff;
          margin-bottom: 1rem;
        }

        .robot-display p {
          font-size: 1.1rem;
          color: #666;
        }

        /* Services Section */
        .services {
          padding: 4rem 5%;
          background: #1a1a2e;
          color: white;
        }

        .services .section-title {
          color: white;
        }

        .service-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        .service-card {
          background: #16213e;
          padding: 2rem;
          border-radius: 10px;
          text-align: center;
          transition: transform 0.3s;
        }

        .service-card:hover {
          transform: translateY(-5px);
        }

        .service-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .service-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: #00d4ff;
        }

        .service-card p {
          color: #e0e0e0;
        }

        /* Contact Section */
        .contact {
          padding: 4rem 5%;
          background: #f5f5f5;
          text-align: center;
        }

        .contact-content {
          max-width: 600px;
          margin: 0 auto;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 2rem;
        }

        .contact-item {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          font-size: 1.1rem;
          color: #555;
        }

        .contact-item span {
          font-size: 1.5rem;
        }

        /* Footer */
        .footer {
          background: #1a1a2e;
          color: white;
          text-align: center;
          padding: 2rem 5%;
        }

        .footer p {
          color: #e0e0e0;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .nav-links {
            gap: 1rem;
          }

          .hero h1 {
            font-size: 2rem;
          }

          .hero p {
            font-size: 1.1rem;
          }

          .about-content {
            grid-template-columns: 1fr;
          }

          .about-image {
            font-size: 6rem;
          }

          .section-title {
            font-size: 2rem;
          }

          .robot-icon {
            font-size: 4rem;
          }

          .robot-display {
            padding: 2rem 1rem;
          }
        }

        @media (max-width: 480px) {
          .nav {
            flex-direction: column;
            gap: 1rem;
          }

          .nav-links {
            flex-direction: column;
            gap: 0.5rem;
            text-align: center;
          }

          .hero {
            padding: 3rem 5% 2rem;
          }

          .hero h1 {
            font-size: 1.8rem;
          }

          .cta-btn {
            padding: 0.8rem 2rem;
            font-size: 1rem;
          }

          .tab-btn {
            padding: 0.6rem 1.5rem;
            font-size: 0.9rem;
          }
        }
      `}</style>

      {/* Header */}
      <header className="header">
        <nav className="nav">
          <div className="logo">BROBOT</div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#robots">Robots</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <h1>Welcome to Brobot</h1>
        <p>Advanced Robots for Your Business Needs</p>
        <button className="cta-btn">Get Started</button>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <h2 className="section-title">About Us</h2>
          <div className="about-content">
            <div className="about-text">
              <h3>Building the Future</h3>
              <p>
                Brobot is a leading robot manufacturing and service company 
                specializing in creating intelligent robots for various work purposes.
              </p>
              <p>
                Our robots are designed to assist in retail, security, and general 
                service tasks, making your business more efficient and productive.
              </p>
              <p>
                We combine cutting-edge technology with practical solutions to 
                deliver robots that truly make a difference.
              </p>
            </div>
            <div className="about-image">
              🤖
            </div>
          </div>
        </div>
      </section>

      {/* Robots Section */}
      <section className="robots" id="robots">
        <div className="container">
          <h2 className="section-title">Our Robots</h2>
          
          <div className="robot-tabs">
            {robots.map((robot, index) => (
              <button
                key={index}
                className={`tab-btn ${activeRobot === index ? 'active' : ''}`}
                onClick={() => setActiveRobot(index)}
              >
                {robot.name}
              </button>
            ))}
          </div>

          <div className="robot-display">
            <div className="robot-icon">{robots[activeRobot].icon}</div>
            <h3>{robots[activeRobot].name}</h3>
            <h4>{robots[activeRobot].role}</h4>
            <p>{robots[activeRobot].desc}</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services" id="services">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <div className="service-grid">
            <div className="service-card">
              <div className="service-icon">🏭</div>
              <h3>Manufacturing</h3>
              <p>Custom robot manufacturing tailored to your business requirements</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔧</div>
              <h3>Maintenance</h3>
              <p>Regular maintenance and support to keep your robots running smoothly</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📚</div>
              <h3>Training</h3>
              <p>Comprehensive training programs for your team to work with robots</p>
            </div>
            <div className="service-card">
              <div className="service-icon">💡</div>
              <h3>Consultation</h3>
              <p>Expert advice on implementing robotic solutions in your business</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="container">
          <h2 className="section-title">Contact Us</h2>
          <div className="contact-content">
            <p>Get in touch with us to learn more about our robots and services</p>
            <div className="contact-info">
              <div className="contact-item">
                <span>📧</span>
                <p>bapibaidya05@gmail.com</p>
              </div>
              <div className="contact-item">
                <span>📱</span>
                <p>+91 7585810902</p>
              </div>
              <div className="contact-item">
                <span>📍</span>
                <p>Golapbag Bardhaman</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 00241 xyz.</p>
          <p>Building by Bapi Baidya</p>
        </div>
      </footer>
    </div>
  );
}
