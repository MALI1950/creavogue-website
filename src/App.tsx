import './App.css'

function App() {
  return (
    <div className="page">
      <nav className="navbar">
        <h2 className="logo">Creavogue</h2>
        <div className="navLinks">
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <p className="heroTag">Fashion & Lifestyle Influencer Marketing</p>
        <h1>Connecting creators with brands that fit.</h1>
        <p className="heroText">
          Creavogue helps fashion and lifestyle creators secure quality brand
          partnerships and build long-term opportunities.
        </p>
        <button className="btn">Get Started</button>
      </section>

      <section id="services" className="section">
        <h2>Services</h2>
        <div className="cardGrid">
          <div className="card">
            <h3>Influencer Outreach</h3>
            <p>
              We connect creators with relevant brands and partnership
              opportunities that match their style and audience.
            </p>
          </div>

          <div className="card">
            <h3>Brand Deals</h3>
            <p>
              We help secure collaborations that feel authentic, professional
              and valuable for both creators and brands.
            </p>
          </div>

          <div className="card">
            <h3>Campaign Support</h3>
            <p>
              From first contact to final delivery, we help manage campaigns
              smoothly and professionally.
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="section aboutSection">
        <div className="aboutBox">
          <h2>About Creavogue</h2>
          <p>
            Creavogue is a modern influencer marketing agency focused on fashion
            and lifestyle creators. We help creators grow through strong brand
            partnerships and help brands work with talent that feels aligned and
            genuine.
          </p>
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <div className="contactBox">
          <p>Muhammad Ali</p>
          <p>Professional influencer marketing agency for fashion and lifestyle creators.</p>
          <p>creavogue.com</p>
        </div>
      </section>
    </div>
  )
}

export default App