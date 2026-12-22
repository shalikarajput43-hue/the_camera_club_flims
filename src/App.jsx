import { useState, useEffect } from 'react'
import './App.css'

function App() {

const portfolioPhotos = Array.from(
  { length: 6 },
  (_, index) => `/images/photo${index + 11}.jpeg`
)

const [activePhoto, setActivePhoto] = useState(0)

useEffect(() => {
  const timer = setInterval(() => {
    setActivePhoto((previous) => (previous + 1) % portfolioPhotos.length)
  }, 2500)

  return () => clearInterval(timer)
}, [])

    const [introFinished, setIntroFinished] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIntroFinished(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])
    const [selectedImage, setSelectedImage] = useState(null)
  return (
  <main>
    {!introFinished && (
      <div className="intro-screen">
        <div className="intro-camera">
  <div className="pixel-camera">
    <div className="pixel-flash"></div>
    <div className="pixel-lens"></div>
    <div className="pixel-viewfinder"></div>
  </div>
</div>
        <h1>THE CAMERA CLUB</h1>
        <p>CAPTURING MOMENTS. CREATING MEMORIES.</p>
        <div className="camera-flash"></div>
      </div>
    )}
      <nav className="navbar">
        <h2>THE CAMERA CLUB</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#gallery">Portfolio</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <p className="gold-text">CAPTURING YOUR BEAUTIFUL MOMENTS</p>
        <h1>Every Picture<br />Tells a Story.</h1>
        <p>We capture emotions, memories and timeless love.</p>
        <a href="#contact" className="gold-button">BOOK YOUR SHOOT</a>
      </section>

      <section className="about" id="about">
        <p className="gold-text">WELCOME TO THE CAMERA CLUB</p>
        <h2>Moments That Last Forever.</h2>
        <p>
          We believe every moment has a story worth remembering.
          From beautiful weddings to unforgettable celebrations,
          we turn your special moments into timeless memories.
        </p>
      </section>

      
<section className="services" id="services">
  <p className="gold-text">WHAT WE DO</p>
  <h2>Our Photography Services</h2>
  <p className="services-subtitle">
    Every special moment deserves to be beautifully captured.
  </p>

  <div className="service-grid">
    <div className="service-card">
      <img
  src="/images/photo1.jpeg"
  alt="Wedding Photography"
  onClick={() => setSelectedImage("/images/photo1.jpeg")}
/>
      <h3>Wedding Photography</h3>
    </div>

    <div className="service-card">
      <img src="/images/photo9.jpeg" alt="Pre-Wedding Shoots" />
      <h3>Pre-Wedding Shoots</h3>
    </div>

    <div className="service-card">
      <img src="/images/photo23.jpeg" alt="Candid Photography" />
      <h3>Candid Photography</h3>
    </div>

    <div className="service-card">
      <img src="/images/photo21.jpeg" alt="Cinematic Wedding Films" />
      <h3>Cinematic Wedding Films</h3>
    </div>

    <div className="service-card">
      <img src="/images/photo24.jpeg" alt="Birthday Photography" />
      <h3>Birthday Photography</h3>
    </div>

    <div className="service-card">
      <img src="/images/photo25.jpeg" alt="Event Photography" />
      <h3>Event Photography</h3>
    </div>
  </div>
</section>


      <section className="gallery" id="gallery">
        <p className="gold-text">OUR PORTFOLIO</p>
        <h2>Stories Through Our Lens</h2>
        <p className="gallery-subtitle">
          Real moments. Real emotions. Timeless memories.
        </p>

        
<div className="portfolio-slideshow">
  {portfolioPhotos.map((photo, index) => (
    <img
      key={photo}
      src={photo}
      alt={`Photography portfolio ${index + 11}`}
      className={activePhoto === index ? 'active' : ''}
    />
    ))}
</div>

</section>

<section className="contact" id="contact"></section>


      <section className="contact" id="contact">
        <p className="gold-text">LET'S CREATE MEMORIES</p>
        <h2>Let's Capture Your Story.</h2>
        <p>Have an upcoming wedding or special event?</p>
        <a
          href="https://wa.me/918384860473?text=Hello%21%20I%20found%20The%20Camera%20Club%20website%20and%20I%27m%20interested%20in%20booking%20a%20photography%20service.%20Could%20you%20please%20share%20your%20packages%20and%20availability%3F"
          target="_blank"
          rel="noreferrer"
          className="gold-button"
        >
          CONTACT US ON WHATSAPP
        </a>
      </section>

      <footer>
        <h2>THE CAMERA CLUB</h2>
        <p>Capturing moments. Creating memories.</p>
        <p>© 2026 The Camera Club. All rights reserved.</p>
      </footer>
    </main>
  )
}

export default App
