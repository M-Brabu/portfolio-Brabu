import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Contact from './Contact'
import AutomationProjects from './AutomationProjects'
import movie from '../assets/movie.png'
import skywing from '../assets/skywing.png'
import codelens from '../assets/codelens.png'
import github from '../assets/github.png'
import netlify from '../assets/netlify.svg'
import vercel from '../assets/vercel.png'
import weather from '../assets/weather.png'

const PROJECTS = [
  {
    title: 'Movie Hunt',
    image: movie,
    imageAlt: 'Movie Hunt',
    description:
      'A movie discovery web app that displays trending films, lets users browse by genre (Comedy, Action, Animation, etc.), and search movies by title.',
    features: [
      'Top 10 Trending Movies',
      'Search movies by name',
      'Browse movies by genre',
    ],
    tech: ['ReactJS', 'Bootstrap', 'OMDB API', 'TMDB API'],
    githubUrl: 'https://github.com/M-Brabu/Movie-App.git',
    liveUrl: 'https://moviehunterz.netlify.app/',
    liveIcon: netlify,
    liveLabel: 'Live Demo',
  },
  {
    title: 'Code Lens',
    image: codelens,
    imageAlt: 'Code Lens',
    description:
      'An AI-powered code reviewing application where users paste code into an editor and receive a structured technical breakdown.',
    features: [
      'Line-by-line explanation of code',
      'Time & Space Complexity analysis',
      'Improved code suggestions & bug details',
    ],
    tech: ['ReactJS', 'NodeJS', 'ExpressJS', 'Gemini API'],
    githubUrl: 'https://github.com/M-Brabu/code-reviewer.git',
    liveUrl: 'https://code-reviewer-rust-six.vercel.app/',
    liveIcon: vercel,
    liveLabel: 'Live Demo',
  },
  {
    title: 'Sky Wings',
    image: skywing,
    imageAlt: 'Sky Wings',
    description:
      'A showcase site built for the IBM Cognos Analytics internship using the SkyWings Travels Company dataset.',
    features: [
      'Interactive Dashboard',
      'Data Exploration',
      'Story Presentation & Reports',
    ],
    tech: ['ReactJS', 'IBM Cognos Analytics'],
    githubUrl: 'https://github.com/M-Brabu/Skywings.git',
    liveUrl: 'https://skywings-cognos-analysis-brabu.netlify.app',
    liveIcon: netlify,
    liveLabel: 'Live Demo',
  },
  {
    title: 'Weather App',
    image: weather,
    imageAlt: 'Weather App',
    description:
      'A clean weather web application that fetches and displays real-time weather details for any city searched by the user.',
    features: [
      'City-based weather lookup',
      'Live temperature & condition details',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'OpenWeather API'],
    githubUrl: 'https://github.com/M-Brabu/weather-app.git',
    liveUrl: 'https://lively-scone-b4ac8b.netlify.app/',
    liveIcon: netlify,
    liveLabel: 'Live Demo',
  },
]

function Project() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [hash])

  return (
    <div className="page-shell">
      <Navbar />
      <main className="main-content">
        <div className="page-header">
          <span className="eyebrow-pill">Work</span>
          <h1 className="page-title">Featured Projects</h1>
          <p className="page-subtitle">
            Applications I&apos;ve built using React, Node.js, AI APIs, and data
            analytics tools.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-head">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="project-img"
                />
                <h2 className="project-title">{project.title}</h2>
              </div>

              <p className="project-description">{project.description}</p>

              <ul className="project-features">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <div className="tech-stack">
                {project.tech.map((item) => (
                  <span className="tech-chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>

              <div className="live-github">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link-btn"
                >
                  <img src={github} alt="" className="live-git" />
                  <span>GitHub</span>
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link-btn"
                >
                  <img src={project.liveIcon} alt="" className="live-git" />
                  <span>{project.liveLabel}</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <AutomationProjects />
      </main>
      <Contact />
    </div>
  )
}

export default Project
