import Navbar from './Navbar'
import Contact from './Contact'
import html from '../assets/html.png'
import css from '../assets/css.png'
import js from '../assets/js.png'
import bootstrap from '../assets/bootstrap.png'
import reactjs from '../assets/reactjs.png'
import nodejs from '../assets/nodejs.png'
import expressjs from '../assets/expressjs.png'
import mongodb from '../assets/mongodb.png'
import sql from '../assets/sql.png'
import compass from '../assets/compass.png'
import java from '../assets/java.png'
import git from '../assets/git.png'
import github from '../assets/github.png'
import postman from '../assets/postman.png'
import vscode from '../assets/vscode.png'
import n8n from '../assets/n8n.svg'

const SKILL_GROUPS = [
  {
    category: 'Frontend',
    badgeColor: 'var(--tint-coral)',
    items: [
      { name: 'HTML', icon: html },
      { name: 'CSS', icon: css },
      { name: 'JavaScript', icon: js },
      { name: 'Bootstrap', icon: bootstrap },
      { name: 'React.js', icon: reactjs },
    ],
  },
  {
    category: 'Backend',
    badgeColor: 'var(--tint-teal)',
    items: [
      { name: 'Node.js', icon: nodejs },
      { name: 'Express.js', icon: expressjs },
    ],
  },
  {
    category: 'Database',
    badgeColor: 'var(--tint-emerald)',
    items: [
      { name: 'MongoDB', icon: mongodb },
      { name: 'SQL', icon: sql },
    ],
  },
  {
    category: 'Tools',
    badgeColor: 'var(--tint-amber)',
    items: [
      { name: 'Git', icon: git },
      { name: 'GitHub', icon: github },
      { name: 'n8n', icon: n8n },
      { name: 'Postman', icon: postman },
      { name: 'VS Code', icon: vscode },
      { name: 'MongoDB Compass', icon: compass },
    ],
  },
  {
    category: 'Programming Language',
    badgeColor: 'var(--tint-indigo)',
    items: [{ name: 'Java', icon: java }],
  },
]

function Skills() {
  return (
    <div className="page-shell">
      <Navbar />
      <main className="main-content">
        <div className="page-header">
          <span className="eyebrow-pill">Toolkit</span>
          <h1 className="page-title">Skills &amp; Technologies</h1>
          <p className="page-subtitle">
            Languages, frameworks, databases, and developer tools I work with.
          </p>
        </div>

        <div className="skills-stack">
          {SKILL_GROUPS.map((group) => (
            <section className="skill-group-card" key={group.category}>
              <h2
                className="skill-heading"
                style={{ backgroundColor: group.badgeColor }}
              >
                {group.category}
              </h2>
              <div className="skill-img-div">
                {group.items.map((skill) => (
                  <div className="skill-item" key={skill.name}>
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      className="skill-img"
                    />
                    <span className="skill-label">{skill.name}</span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Contact />
    </div>
  )
}

export default Skills
