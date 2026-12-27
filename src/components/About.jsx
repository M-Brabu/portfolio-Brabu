import Navbar from './Navbar'
import Contact from './Contact'
import alo from '../assets/alo.png'
import ibm from '../assets/IBM.webp'
import ucen from '../assets/ucen.webp'
import snm from '../assets/snm.webp'
import nptel from '../assets/nptel.jpg'
import naan from '../assets/naan.png'
import hackerrank from '../assets/hackerrank.png'

const EDUCATION = [
  {
    tag: 'College',
    img: ucen,
    alt: 'University College of Engineering Nagercoil',
    title: 'University College of Engineering Nagercoil (2023–2027)',
    subtitle: 'B.E. Computer Science and Engineering',
    detail: 'CGPA: 8.56 (up to Semester 6)',
  },
  {
    tag: 'School',
    img: snm,
    alt: 'SNM Hindu Vidyalaya Krishnancoil',
    title: 'SNM Hindu Vidyalaya Krishnancoil (2021–2022)',
    subtitle: 'Higher Secondary (Class XII)',
    detail: 'XII Percentage: 90%',
  },
]

const INTERNSHIPS = [
  {
    tag: 'Jun 2026 – Jul 2026',
    img: alo,
    alt: 'Alo Info Tech',
    title: 'MERN Stack Intern',
    subtitle: 'Alo Info Tech',
    detail:
      'Gained practical experience with React.js, Node.js, Express.js, and MongoDB—building responsive web applications, integrating REST APIs, handling database operations, and using Git/GitHub for version control.',
  },
  {
    tag: 'Mar 2026 – Apr 2026',
    img: ibm,
    alt: 'IBM',
    title: 'Data Analytics Intern',
    subtitle: 'IBM - Adroit Virtual Internship',
    detail:
      'Selected through the Naan Mudhalvan program for an IBM Cognos Analytics internship, gaining hands-on experience in data analysis, visualization, dashboard creation, and report generation.',
  },
]

const ACHIEVEMENTS = [
  {
    tag: 'Prize Winner',
    img: ucen,
    alt: 'University College of Engineering Nagercoil',
    title: 'Prompt Engineering',
    subtitle: 'Crezenta Symposium',
    detail:
      'Secured prize for Best Prompt Engineer for website creation using Lovable, Bolt, and Antigravity.',
  },
  {
    tag: 'Award',
    img: ucen,
    alt: 'University College of Engineering Nagercoil',
    title: 'Best Performer Award',
    subtitle: 'Induction Programme',
    detail:
      'Recognized for active participation in the Induction Programme held at University College of Engineering Nagercoil.',
  },
]

const CERTIFICATIONS = [
  {
    tag: '97% Gold Elite',
    img: nptel,
    alt: 'NPTEL IIT Kharagpur',
    title: 'Programming in Java',
    subtitle: 'NPTEL - IIT Kharagpur',
    detail: 'Secured 97% Gold Elite Certification in Programming in Java.',
  },
  {
    tag: 'Certified',
    img: hackerrank,
    alt: 'HackerRank',
    title: 'SQL Basics',
    subtitle: 'HackerRank',
    detail: 'Cleared the Basic SQL certification assessment on HackerRank.',
  },
  {
    tag: 'Certified',
    img: ibm,
    alt: 'IBM Cognos Analytics',
    title: 'Data Analytics',
    subtitle: 'IBM Cognos Analytics',
    detail:
      'Data Analytics certification using IBM Cognos for building interactive dashboards and reports.',
  },
  {
    tag: 'Certified',
    img: naan,
    alt: 'Naan Mudhalvan and IBM',
    title: 'Front End Technologies',
    subtitle: 'Naan Mudhalvan & IBM',
    detail:
      'Covered core front-end technologies including HTML, CSS, JavaScript, and React.js.',
  },
]

function SectionBlock({ title, bannerClass, items }) {
  return (
    <section className="about-section">
      <h2 className={`section-banner ${bannerClass}`}>{title}</h2>
      <div className="cards-grid">
        {items.map((item) => (
          <article className="info-card" key={`${item.title}-${item.subtitle}`}>
            <div className="card-top">
              <img src={item.img} alt={item.alt} className="about-img" />
              <div>
                <span className="card-tag">{item.tag}</span>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-subtitle">{item.subtitle}</p>
              </div>
            </div>
            <p className="card-body">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <div className="page-shell">
      <Navbar />
      <main className="main-content">
        <div className="page-header">
          <span className="eyebrow-pill">Background</span>
          <h1 className="page-title">
            Education, Experience &amp; Achievements
          </h1>
          <p className="page-subtitle">
            My academic journey, internships, awards, and verified
            certifications.
          </p>
        </div>

        <SectionBlock
          title="Education"
          bannerClass="banner-indigo"
          items={EDUCATION}
        />
        <SectionBlock
          title="Internships"
          bannerClass="banner-teal"
          items={INTERNSHIPS}
        />
        <SectionBlock
          title="Achievements"
          bannerClass="banner-amber"
          items={ACHIEVEMENTS}
        />
        <SectionBlock
          title="Certifications"
          bannerClass="banner-coral"
          items={CERTIFICATIONS}
        />
      </main>
      <Contact />
    </div>
  )
}

export default About
