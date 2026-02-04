import React, { useState, useEffect } from 'react';

export default function BrobotLanding() {
  const [scrollY, setScrollY] = useState(0);
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveService((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const robots = [
    {
      name: "RetailBot Pro",
      role: "Shopkeeper Assistant",
      features: ["24/7 Operation", "Customer Service", "Inventory Management"],
      image: "🤖"
    },
    {
      name: "GuardianX",
      role: "Security Guard",
      features: ["Patrol Automation", "Threat Detection", "Real-time Alerts"],
      image: "🛡️"
    },
    {
      name: "ServiceBot Elite",
      role: "Multi-Purpose Assistant",
      features: ["Custom Tasks", "AI Learning", "Remote Control"],
      image: "⚙️"
    }
  ];

  return (
    <div className="brobot-container">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;400;600;700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --primary: #00d9ff;
          --secondary: #ff006e;
          --dark: #0a0e27;
          --darker: #050814;
          --accent: #7b2cbf;
          --light: #e0e7ff;
        }

        body {
          overflow-x: hidden;
        }

        .brobot-container {
          font-family: 'Rajdhani', sans-serif;
          background: var(--darker);
          color: var(--light);
          min-height: 100vh;
          position: relative;
        }

        /* Animated Background */
        .brobot-container::before {
          content: '';
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: 
            radial-gradient(circle at 20% 50%, rgba(0, 217, 255, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(255, 0, 110, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 20%, rgba(123, 44, 191, 0.1) 0%, transparent 50%);
          z-index: 0;
          animation: bgPulse 15s ease-in-out infinite;
        }

        @keyframes bgPulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.8; }
        }

        /* Grid Pattern */
        .grid-pattern {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: 
            linear-gradient(rgba(0, 217, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 217, 255, 0.03) 1px, transparent 1px);
          background-size: 50px 50px;
          z-index: 0;
          animation: gridSlide 20s linear infinite;
        }

        @keyframes gridSlide {
          0% { transform: translateY(0); }
          100% { transform: translateY(50px); }
        }

        /* Header */
        .header {
          position: relative;
          z-index: 10;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 2rem 5%;
          background: rgba(10, 14, 39, 0.8);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 217, 255, 0.2);
          animation: slideDown 0.8s ease-out;
        }

        @keyframes slideDown {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .logo {
          font-family: 'Orbitron', sans-serif;
          font-size: 2rem;
          font-weight: 900;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: 2px;
          text-transform: uppercase;
          animation: glowPulse 2s ease-in-out infinite;
        }

        @keyframes glowPulse {
          0%, 100% {
            filter: drop-shadow(0 0 8px var(--primary));
          }
          50% {
            filter: drop-shadow(0 0 20px var(--primary));
          }
        }

        .nav {
          display: flex;
          gap: 2.5rem;
        }

        .nav-link {
          color: var(--light);
          text-decoration: none;
          font-size: 1.1rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          position: relative;
          transition: color 0.3s;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--primary);
          transition: width 0.3s;
        }

        .nav-link:hover {
          color: var(--primary);
        }

        .nav-link:hover::after {
          width: 100%;
        }

        /* Hero Section */
        .hero {
          position: relative;
          z-index: 1;
          padding: 8rem 5% 6rem;
          text-align: center;
          overflow: hidden;
        }

        .hero-title {
          font-family: 'Orbitron', sans-serif;
          font-size: 5rem;
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          background: linear-gradient(135deg, var(--primary), var(--light), var(--secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: titleFloat 1s ease-out;
          text-transform: uppercase;
          letter-spacing: 3px;
        }

        @keyframes titleFloat {
          from {
            transform: translateY(50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .hero-subtitle {
          font-size: 1.5rem;
          color: var(--light);
          margin-bottom: 1rem;
          font-weight: 300;
          opacity: 0;
          animation: fadeInUp 1s ease-out 0.3s forwards;
        }

        .hero-tagline {
          font-size: 1.2rem;
          color: rgba(224, 231, 255, 0.7);
          margin-bottom: 3rem;
          opacity: 0;
          animation: fadeInUp 1s ease-out 0.5s forwards;
        }

        @keyframes fadeInUp {
          from {
            transform: translateY(30px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .cta-button {
          display: inline-block;
          padding: 1.2rem 3rem;
          font-size: 1.2rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: var(--darker);
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          border: none;
          border-radius: 50px;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: transform 0.3s, box-shadow 0.3s;
          opacity: 0;
          animation: fadeInUp 1s ease-out 0.7s forwards;
        }

        .cta-button::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }

        .cta-button:hover::before {
          width: 300px;
          height: 300px;
        }

        .cta-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(0, 217, 255, 0.4);
        }

        /* Robots Section */
        .robots-section {
          position: relative;
          z-index: 1;
          padding: 6rem 5%;
          background: rgba(10, 14, 39, 0.6);
        }

        .section-title {
          font-family: 'Orbitron', sans-serif;
          font-size: 3rem;
          font-weight: 900;
          text-align: center;
          margin-bottom: 4rem;
          background: linear-gradient(135deg, var(--primary), var(--light));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .robots-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 3rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        .robot-card {
          background: linear-gradient(135deg, rgba(0, 217, 255, 0.05), rgba(255, 0, 110, 0.05));
          border: 2px solid rgba(0, 217, 255, 0.3);
          border-radius: 20px;
          padding: 2.5rem;
          transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
          position: relative;
          overflow: hidden;
          animation: cardFloat 1s ease-out backwards;
        }

        .robot-card:nth-child(1) { animation-delay: 0.1s; }
        .robot-card:nth-child(2) { animation-delay: 0.2s; }
        .robot-card:nth-child(3) { animation-delay: 0.3s; }

        @keyframes cardFloat {
          from {
            transform: translateY(50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .robot-card::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(45deg, transparent, rgba(0, 217, 255, 0.1), transparent);
          transform: rotate(45deg);
          transition: transform 0.6s;
        }

        .robot-card:hover::before {
          transform: rotate(45deg) translateX(100%);
        }

        .robot-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 217, 255, 0.3);
          border-color: var(--primary);
        }

        .robot-icon {
          font-size: 4rem;
          margin-bottom: 1.5rem;
          display: block;
          filter: drop-shadow(0 0 10px var(--primary));
        }

        .robot-name {
          font-family: 'Orbitron', sans-serif;
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 0.5rem;
          letter-spacing: 1px;
        }

        .robot-role {
          font-size: 1.2rem;
          color: rgba(224, 231, 255, 0.8);
          margin-bottom: 1.5rem;
          font-weight: 300;
        }

        .robot-features {
          list-style: none;
          margin-top: 1.5rem;
        }

        .robot-features li {
          padding: 0.7rem 0;
          border-bottom: 1px solid rgba(0, 217, 255, 0.2);
          color: var(--light);
          font-size: 1.1rem;
          position: relative;
          padding-left: 1.5rem;
        }

        .robot-features li::before {
          content: '▸';
          position: absolute;
          left: 0;
          color: var(--primary);
          font-weight: bold;
        }

        /* Services Section */
        .services-section {
          position: relative;
          z-index: 1;
          padding: 6rem 5%;
          background: linear-gradient(135deg, rgba(5, 8, 20, 0.8), rgba(10, 14, 39, 0.8));
        }

        .services-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .service-info h2 {
          font-family: 'Orbitron', sans-serif;
          font-size: 2.5rem;
          font-weight: 900;
          margin-bottom: 2rem;
          color: var(--primary);
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .service-list {
          list-style: none;
        }

        .service-item {
          padding: 1.5rem;
          margin-bottom: 1rem;
          background: rgba(0, 217, 255, 0.05);
          border-left: 4px solid transparent;
          border-radius: 8px;
          transition: all 0.3s;
          cursor: pointer;
        }

        .service-item.active {
          background: rgba(0, 217, 255, 0.15);
          border-left-color: var(--primary);
          transform: translateX(10px);
        }

        .service-item h3 {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--light);
          margin-bottom: 0.5rem;
        }

        .service-item p {
          color: rgba(224, 231, 255, 0.7);
          line-height: 1.6;
        }

        .service-visual {
          background: linear-gradient(135deg, rgba(0, 217, 255, 0.1), rgba(255, 0, 110, 0.1));
          border: 2px solid rgba(0, 217, 255, 0.3);
          border-radius: 20px;
          padding: 3rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .service-visual::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, var(--primary) 0%, transparent 70%);
          transform: translate(-50%, -50%);
          opacity: 0.2;
          animation: pulse 3s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.2; }
          50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.3; }
        }

        .service-visual-icon {
          font-size: 8rem;
          filter: drop-shadow(0 0 30px var(--primary));
          position: relative;
          z-index: 1;
        }

        /* Footer */
        .footer {
          position: relative;
          z-index: 1;
          padding: 3rem 5%;
          background: rgba(5, 8, 20, 0.95);
          border-top: 1px solid rgba(0, 217, 255, 0.2);
          text-align: center;
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
        }

        .footer-text {
          color: rgba(224, 231, 255, 0.6);
          font-size: 1rem;
          margin-bottom: 1rem;
        }

        .footer-logo {
          font-family: 'Orbitron', sans-serif;
          font-size: 1.5rem;
          font-weight: 900;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
        }

        /* Responsive */
        @media (max-width: 968px) {
          .hero-title {
            font-size: 3.5rem;
          }

          .services-content {
            grid-template-columns: 1fr;
          }

          .nav {
            gap: 1.5rem;
          }

          .nav-link {
            font-size: 0.95rem;
          }

          .section-title {
            font-size: 2.5rem;
          }
        }

        @media (max-width: 640px) {
          .header {
            flex-direction: column;
            gap: 1.5rem;
            padding: 1.5rem 5%;
          }

          .hero {
            padding: 5rem 5% 4rem;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .hero-subtitle {
            font-size: 1.2rem;
          }

          .nav {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }

          .robots-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="grid-pattern"></div>

      {/* Header */}
      <header className="header">
        <div className="logo">Brobot</div>
        <nav className="nav">
          <a href="#home" className="nav-link">Home</a>
          <a href="#robots" className="nav-link">Robots</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <h1 className="hero-title">The Future of Work</h1>
        <p className="hero-subtitle">Advanced Robotics for Modern Business</p>
        <p className="hero-tagline">Manufacturing intelligent robots that work alongside humans</p>
        <button className="cta-button">Explore Our Robots</button>
      </section>

      {/* Robots Section */}
      <section className="robots-section" id="robots">
        <h2 className="section-title">Our Robot Collection</h2>
        <div className="robots-grid">
          {robots.map((robot, index) => (
            <div key={index} className="robot-card">
              <span className="robot-icon">{robot.image}</span>
              <h3 className="robot-name">{robot.name}</h3>
              <p className="robot-role">{robot.role}</p>
              <ul className="robot-features">
                {robot.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section" id="services">
        <div className="services-content">
          <div className="service-info">
            <h2>Our Services</h2>
            <ul className="service-list">
              <li 
                className={`service-item ${activeService === 0 ? 'active' : ''}`}
                onMouseEnter={() => setActiveService(0)}
              >
                <h3>Manufacturing</h3>
                <p>Custom-built robots designed for your specific business needs</p>
              </li>
              <li 
                className={`service-item ${activeService === 1 ? 'active' : ''}`}
                onMouseEnter={() => setActiveService(1)}
              >
                <h3>Maintenance</h3>
                <p>24/7 support and regular maintenance to keep your robots running smoothly</p>
              </li>
              <li 
                className={`service-item ${activeService === 2 ? 'active' : ''}`}
                onMouseEnter={() => setActiveService(2)}
              >
                <h3>Training</h3>
                <p>Comprehensive training programs for your team to work with robots</p>
              </li>
            </ul>
          </div>
          <div className="service-visual">
            <div className="service-visual-icon">
              {activeService === 0 ? '🏭' : activeService === 1 ? '🔧' : '📚'}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contact">
        <div className="footer-content">
          <div className="footer-logo">Brobot</div>
          <p className="footer-text">Building tomorrow's workforce, today.</p>
          <p className="footer-text">© 2026 Brobot. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
