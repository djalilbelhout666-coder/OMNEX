
import React from "react";

const services = [
  { icon: "✦", name: "AI Assistant", desc: "Chat, research and create with AI." },
  { icon: "🎨", name: "AI Image Studio", desc: "Create stunning images and designs." },
  { icon: "✍️", name: "AI Writer", desc: "Write articles, books and content." },
  { icon: "🎬", name: "AI Video Studio", desc: "Explore AI video creation tools." },
  { icon: "💻", name: "Website Builder", desc: "Build your next website." },
  { icon: "🛍️", name: "Digital Marketplace", desc: "Discover services and digital products." }
];

export default function App() {
  return (
    <div className="app">
      <header className="navbar">
        <a className="logo" href="#">OMNEX<span>.</span></a>
        <nav>
          <a href="#tools">AI Tools</a>
          <a href="#marketplace">Marketplace</a>
          <a href="#about">About</a>
        </nav>
        <button className="login">Sign in</button>
      </header>

      <main>
        <section className="hero">
          <div className="tag">✦ ONE PLATFORM. ENDLESS POSSIBILITIES.</div>
          <h1>Everything you need.<br /><span>All in one universe.</span></h1>
          <p>
            Discover AI tools, create amazing projects, sell digital products
            and connect with a global community.
          </p>
          <div className="hero-actions">
            <a className="primary" href="#tools">Explore OMNEX ↗</a>
            <a className="secondary" href="#marketplace">Explore marketplace</a>
          </div>
          <div className="hero-stats">
            <div><strong>AI</strong><small>Creative tools</small></div>
            <div><strong>GLOBAL</strong><small>Digital marketplace</small></div>
            <div><strong>∞</strong><small>Possibilities</small></div>
          </div>
        </section>

        <section className="tools" id="tools">
          <div className="section-heading">
            <span>THE OMNEX ECOSYSTEM</span>
            <h2>One platform. Many possibilities.</h2>
            <p>Everything to create, work, grow and earn.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.name}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.name}</h3>
                <p>{service.desc}</p>
                <span className="card-arrow">Explore ↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="market" id="marketplace">
          <span>CREATE. SELL. GROW.</span>
          <h2>Your next opportunity starts here.</h2>
          <p>Discover services, digital products and new ways to turn your ideas into reality.</p>
          <a className="primary" href="#tools">Discover the ecosystem ↗</a>
        </section>

        <section className="about" id="about">
          <h2>Welcome to OMNEX.</h2>
          <p>A new digital universe connecting creativity, technology and opportunity.</p>
        </section>
      </main>

      <footer>
        <a className="logo" href="#">OMNEX<span>.</span></a>
        <p>One World. Endless Possibilities.</p>
        <small>© 2026 OMNEX. All rights reserved.</small>
      </footer>
    </div>
  );
}
