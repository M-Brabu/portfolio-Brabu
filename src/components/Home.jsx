import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import Contact from './Contact'
import brabu from '../assets/Brabu.png'
import linkedin from '../assets/linkedin.png'
import gmail from '../assets/gmail.png'
import leetcode from '../assets/LeetCode.png'
import gif from '../assets/gif.gif'

function Home() {
  return (
    <div className="page-shell">
      <Navbar />
      <main className="main-content">
        <section className="home-hero">
          <div className="hero-avatar-wrap">
            <img src={brabu} alt="Brabu M" className="brabu-img" />
          </div>
          <div className="brabu-intro">
            <span className="hero-badge">
              Full Stack &amp; n8n Automation Developer
            </span>
            <h1 className="brabu-name">
              Hi, I&apos;m <span>Brabu M</span>
            </h1>
            <p className="hero-bio">
              A final-year B.E. Computer Science and Engineering student and
              aspiring Full Stack &amp; n8n Automation Developer. I enjoy
              building responsive web applications using React.js, Node.js,
              Express.js, and MongoDB, as well as AI-powered n8n workflows that
              turn ideas into practical solutions.
            </p>
            <div className="hero-actions">
              <Link to="/project" className="btn-primary">
                View Projects
              </Link>
              <Link to="/about" className="btn-secondary">
                About &amp; Experience
              </Link>
            </div>
          </div>
        </section>

        <section className="home-grid">
          <div className="home-gif-card">
            <img src={gif} alt="Coding workspace animation" className="img-gif" />
            <span className="gif-caption">
              Crafting clean UIs &amp; practical MERN applications
            </span>
          </div>

          <div className="connect-card">
            <div>
              <h2>Let&apos;s Connect</h2>
              <p>
                Find my coding profiles, connect on LinkedIn, or send me an
                email anytime.
              </p>
            </div>

            <div className="contact-links">
              <a
                href="https://www.linkedin.com/in/brabu-murugan-a7a15b297"
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <img src={linkedin} alt="LinkedIn" className="contact-img" />
                <span>LinkedIn — Brabu Murugan</span>
              </a>

              <a
                href="mailto:brabumurugan18@gmail.com"
                className="social-pill"
              >
                <img src={gmail} alt="Gmail" className="contact-img" />
                <span>brabumurugan18@gmail.com</span>
              </a>

              <a
                href="https://leetcode.com/u/Brabu/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <img src={leetcode} alt="LeetCode" className="contact-img" />
                <span>LeetCode — @Brabu</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Contact />
    </div>
  )
}

export default Home
