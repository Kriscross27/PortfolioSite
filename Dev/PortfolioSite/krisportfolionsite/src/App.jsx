import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

    return (
        <>
            <section id="Header">
                <button>About</button>
                <button>Certifications</button>
                <button>Skills and Experience</button>
                <button>Projects</button>
            </section>
            <section id="About Me">
                <img></img>
                <h1>ABOUT ME</h1>
                <p>THIS IS WHERE ILL TELL YOU ALL ABOUT ME</p>
            </section>
            <section id="Certifications">
                <h1>CERTIFICATIONS</h1>
                <h3>TITLE</h3>
                <img></img>
            </section>
            <section id="SkillsandExperience">
                <h1>SKILLS AND EXPERIENCE</h1>
                <p>SKILL LIST</p>
            </section>
            <section id="Projects">
                <h1>PROJECTS</h1>
                <div>
                    <img></img>
                    <ul>
                        <li>Name: </li>
                        <li># of Memebers: </li>
                        <li>Project Status: </li>
                        <li>Start Date: </li>
                        <li>End Date: </li>
                        <li>More Info</li>
                    </ul>
                </div>
            </section>
        </>
  )
}

export default App
