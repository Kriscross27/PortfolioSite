import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { ProjectCard } from './Components/ProjectCard'
import { useEffect } from 'react'
import profilePic from './assets/KristopherD.jpg'
import certImage1 from './assets/csharpcert.png'
import projectimage1 from './assets/AMinersHaven1.png'
import { Routes, Route, useLocation } from 'react-router-dom';
import { ProjectDetails } from './pages/ProjectDetails'



const projects = [
    {
        id: "kwill",
        name: "Kwill",
        teamsize: "5",
        status: "Maintained",
        startDate: "February 2026",
        endDate: "May 2026",
        image: "https://placeholder.com",
        github: "https://github.com/rzhalsa/kwill",
        purpose: "",
        about: "",
        challenges: "",
        banner: projectimage1,
        gallery: [{image: projectimage1, caption: "a caption"}]
    },
    {
        id: "miners_haven",
        name: "A miner's Haven",
        teamsize: "1",
        status: "Completed prototype",
        startDate: "N/A",
        endDate: "N/A",
        image: projectimage1,
        github: "N/A",
        purpose: "",
        about: "",
        challenges: "",
        banner: projectimage1,
        gallery: [{ image: projectimage1, caption: "a caption" }]
    },
    {
        id: "portfolio_site",
        name: "Portfolio Site",
        teamsize: "1",
        status: "Maintained",
        startDate: "N/A",
        endDate: "N/A",
        image: "https://placeholder.com",
        github: "https://github.com/Kriscross27/PortfolioSite",
        purpose: "",
        about: "",
        challenges: "",
        banner: projectimage1,
        gallery: [{ image: projectimage1, caption: "a caption" }]
    }
    ]

function App() {
    const [count, setCount] = useState(0);
    const [selectedImage, setSelectedImage] = useState(null);
    const location = useLocation();

    useEffect(() => {
        const observers = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                } else {
                    entry.target.classList.remove('show');
                }
            });
        }, { threshold: 0.2 });

        const sections = document.querySelectorAll('section');
        sections.forEach((section) => observers.observe(section));

        return () => sections.forEach((section) => observers.unobserve(section));
    }, [location.pathname]);

    return (
        <>
        <Routes>
            <Route path="/" element={
                    <>
                    <main className="mainPage">
                    <header id="Header">
                        <h2 className="nav-title">Kristopher Duffy</h2>
                        <div className="nav-buttons-container">
                            <button className="nav-button" onClick={() => Scroll('AboutMe')} >About</button>
                            <button className="nav-button" onClick={() => Scroll('Certifications')}>Certifications</button>
                            <button className="nav-button" onClick={() => Scroll('SkillsandExperience')}>Skills and Experience</button>
                            <button className="nav-button" onClick={() => Scroll('Projects')}>Projects</button>
                        </div>

                    </header>
                    <section id="AboutMe">
                        <h1 className="animate-item">ABOUT ME</h1>
                        <div className="AboutContent">
                            <img className="animate-item profile-image" src={profilePic}></img>
                            <p className="animate-item about">Hello and Welcome!<br></br>My Name is Kristopher Duffy and I am an aspiring Software developer and game developer.
                                My journey started in middle school when I wanted to learn how to create video games. I started off on a platform called roblox which made game development easy and accessable
                                to anyone of any age. My first game was a simple platformer where the goal was for the player to climb a tower after that I worked on one of my most enjoyable projects, Mining icremental.
                                A simple incremental game where you have to mine ore to buy upgrades and progress through the world. In highschool, I branched out and learned web development and a bit more about software
                                development, this is where I was exposed to Python as it was the primary language taught at my school. In college I learned more languages, Java, C, C++, C#, and Sql. C# was the only language
                                out those I just listed I learned completely on my own. It was when I started working on terraria mods and I wanted to separate from roblox to make games in unity instead. For my final year in
                                college my C# knowledge came in handy as I overheard a group of 4 students discussing using C# for their backend. Confident in my skills I offered to assist in a project that I consider the biggest
                                learning experience of my career thus far.
                            </p>
                        </div>
                        <div className="extraInfo">
                            <div className="Linkedin animate-item">
                                <h3>Linkedin</h3>
                                <a href="https://linkedin.com/in/kristopher-duffy-294b03248" target="_blank" rel="noreferrer">Linkedin: www.linkedin.com/in/kristopher-duffy-294b03248</a>
                            </div>
                            <div className="Education animate-item">
                                <h3>Education</h3>
                                <p className="School">School: bloomsburg University of Pennsylvania</p>
                                <p className="Degree">Degree: Bachelors of Science in Computer Science</p>
                            </div>
                            <div className="Email animate-item">
                                <h3>Email</h3>
                                <p>Email: KristopherDuffy@outlook.com</p>
                            </div>
                        </div>
                    </section>
                    <section id="Certifications">
                        <h1 className="animate-item">CERTIFICATIONS</h1>
                        <div className="Certs animate-item">
                            <a href="https://www.freecodecamp.org/certification/kristopherduffy/foundational-c-sharp-with-microsoft" target="_blank" rel="noreferrer" title="Click to view certification">
                                <img src={certImage1} alt="Certification Name" />
                            </a>
                        </div>
                    </section>
                    <section id="SkillsandExperience">
                        <h1 className="animate-item">SKILLS AND EXPERIENCE</h1>
                        <ul className="animate-item Skills">
                            <li>Critical Thinking</li>
                            <li>Problem Solving</li>
                            <li>Time Management</li>
                            <li>Detail Oriented</li>
                            <li>Python</li>
                            <li>Java</li>
                            <li>C++</li>
                            <li>C#</li>
                            <li>Lua</li>
                            <li>.Net</li>
                            <li>ASP.NET</li>
                            <li>Software Engineering</li>
                            <li>Software Development</li>
                            <li>NoSQL</li>
                            <li>MongoDB</li>
                            <li>Relational Databases</li>
                            <li>Linux</li>
                            <li>Git</li>
                        </ul>
                    </section>
                    <section id="Projects">
                        <h1 className="animate-item">PROJECTS</h1>
                        <div className="animate-item Projects">
                            {projects.map((object) => (
                                <ProjectCard key={object.id} project={object} onImageClick={setSelectedImage} />
                            ))}
                        </div>
                    </section>
                    </main>
                    
                </>
            } />
            <Route path="/project/:projectId" element={<ProjectDetails projects={projects} onImageClick={setSelectedImage} />} />

            
        </Routes>

        {
            selectedImage && (
                <div className="lightbox-overlay" onClick={() => setSelectedImage(null)}>
                    { }
                    <img
                        src={selectedImage}
                         alt="Enlarged view"
                        className="lightbox-image"
                     />
                </div>
            )
        }
    </>
    )
}

const Scroll = (SectionId) => 
{
    const target = document.getElementById(SectionId);
    if (target)
    {
        const sectionTop = target.getBoundingClientRect().top;
        const headerHeight = document.getElementById('Header').offsetHeight;
        const targetPosition = window.scrollY + sectionTop - headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

export default App
