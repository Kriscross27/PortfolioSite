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
import amh1 from './assets/amh1.png'
import amh2 from './assets/amh2.png'
import amh3 from './assets/amh3.png'
import amh4 from './assets/amh4.png'
import amh5 from './assets/amh5.png'
import amh6 from './assets/amh6.png'
import amh7 from './assets/amh7.png'
import amh8 from './assets/amh8.png'
import amh9 from './assets/amh9.png'
import amh10 from './assets/amh10.png'
import kwillhome from './assets/kwillhome.png'
import kwillhelp from './assets/kwillhelp.png'
import kwillsignup from './assets/kwillsignup.png'
import kwilllogin from './assets/kwilllogin.png'
import kwillcharacterpage from './assets/kwillcharacterpage.png'
import kwillcharactercreator from './assets/kwillcharactercreator.png'
import kwillcharacter from './assets/kwillcharacter.png'
import kwillexport from './assets/kwillexport.png'
import portfolio from './assets/Portfolio.png'






const projects = [
    {
        id: "kwill",
        name: "Kwill",
        teamsize: "5",
        status: "Maintained",
        startDate: "February 2026",
        endDate: "May 2026",
        image: kwillhome,
        github: "https://github.com/rzhalsa/kwill",
        purpose: `Dnd is a tabletop game where immagination and creativity are a priority. One important part of dnd is creating your own character to interact 
        with the world made by the dungeon master. To assist with this process, which could be difficult for new players, I with a group of four other students made a character sheet creator.`,
        about: `I worked on this project with a group of four other students so a total of five including myself. I was excited that I was going to get to put my skills to the test when I heard
        the group wanted to write the backend in C#. This project was a school project that we decided to work on for our Software Engineering capstone class. In this class we used an Agile
        development enviroment and held scrum meetings twice a week. My tasks for the first sprint were to set up models for our MongoDB database, create the database, and build a rough API that could fetch basic information from it.
        Throughout the other sprints I was making changes to our backend as needed by our frontend developers and developed a character sheet calculator
        (which was later replaced by something in the frontend that would make it easier). Eventually, I tasked with setting up our login system in the backend and decided that postgreSQL was
        the best for our login system, as relational databases have fixed data structure and better integrity and atomicity. This was one of my biggest learning experiences
        and probably one of my favorite projects to work on.` ,
        challenges: `The biggest challenge of this project was learning stuff like ASP.Net and Entity Framework Core, which my knowledge of C# greatly assisted me with.`,
        banner: projectimage1,
        gallery: [{ image: kwillhome, caption: "The home page of Kwill which you land on upon opening the site." },
            { image: kwillhelp, caption: "Help section of Kwill which will explain how the site works and how to navigate it." },
            { image: kwillsignup, caption: "Allows you to create an account on Kwill." },
            { image: kwilllogin, caption: "After creating an account you can use your email and password to sign back in" },
            { image: kwillcharacterpage, caption: "The character page before you create a character" },
            { image: kwillcharactercreator, caption: "Allows you to create a character using the information stored in our database" },
            { image: kwillcharacter, caption: "The character page after a character has been created and saved to our database." },
            { image: kwillexport, caption: "Kwill allows you to export your character sheet as JSON" }]
    },
    {
        id: "miners_haven",
        name: "A Miner's Haven",
        teamsize: "1",
        status: "Completed prototype",
        startDate: "N/A",
        endDate: "N/A",
        image: amh1,
        github: "N/A",
        purpose: `I played a lot of incremental games when I was younger and I still play alot of them now. I find them relaxing and of course its satisfying to see a number keep climbing. 
                    The purpose of this game is to showcase my favorite parts of the incremental genre and hopefully make something truly special.`,
        about: `This project start out as a basic click to mine simulator where you got a pickaxe and you clicked on blocks of ore to obtain ore. I wanted it to be similiar to a game I played called
        grass cutting incremental which was a game that had you walk around an cut grass. So I added a blue box at the player's feet and they could just walk around to collect ore. my first
        challenge of this game is that the numbers would eventually get large, too large for roblox's number limit of 10^303 and the BigNumber class was too precise for what I needed. My solution
        was to invent the zeroes class which used a base number that was contained to 12 digits and a zeroes number that would store how many zeroes the number had I then implemented my own math
        functions, like exponentials, logarithms, addition, multiplication, etc. I would later find out that I wasnt the genius I thought I was and that I basically reinvented something called a
        Montissa-exponent class though I am still happy I managed to get that myself without looking anything up. After that class was made I was able to run off with the game, I made a leveling system,
        random ore spawning, many resets that would give resources or have milestones, a saving system, and automation and offline progress. This game was remade as mobile game in android studio
        for a class project and is now being remade in unity to hopefully release on steam in 2027. The android version included a feature where you can shake your device to get a minature boost
        to the ore you collect and animations for the miners that collect the ore for you.`,
        challenges: `The initial challenge was trying to get the systems up. The randomization used a point system for the ores so the higher you go up in rank contributes to what ores can spawn
        this caused issues early they as that number could only be increased so much after research I found a built in system that worked with this as long as I squished the numbers.`,
        banner: projectimage1,
        gallery: [{ image: amh1, caption: "The start, you can collect ores by running into them with the box at your feet." },
            { image: amh2, caption: "Collecting the ores levels you up and you can use collected ore to buy upgrades." },
            { image: amh3, caption: "The door on the left opens up upon reaching level 50. Yoy can enter here and click prestige to reset for a boost." },
            { image: amh4, caption: "Prestiging unlocks prestige upgrades and hints at a reset you can do at level 120" },
            { image: amh5, caption: "Level 120 unlocks advertising. Advertising resets everything for reputation. After advertising once you start generating reputation on reaching level 120 without the need to advertise again." }
            , { image: amh6, caption: "You can buy automation upgrades which will autobuy upgrades and automatically collect ore for you." },
            { image: amh7, caption: "Increasing your rank allows for the chance of more valuable ores to spawn" },
            { image: amh8, caption: "At level 230 you can create a mineshaft, a milestone reset where each milestone takes 10 more levels that the last to achieve, so mineshaft 2 will need level 240" },
            { image: amh9, caption: "you can smelt your ore down into ingots at a base of log10 to buy ingots upgrades and buildings." },
            { image: amh10, caption: "This is currently where the game ends. Descending will bring you into the deep dark which would be a mirror of the cavern layer, forcing you to jump between each layer to progress." }
        ]
    },
    {
        id: "portfolio_site",
        name: "Portfolio Site",
        teamsize: "1",
        status: "Maintained",
        startDate: "N/A",
        endDate: "N/A",
        image: portfolio,
        github: "https://github.com/Kriscross27/PortfolioSite",
        purpose: `The purpose of this site is to showcase projects that I contributed to or developed myself that have meaningfully contributed to my growth as a developer.`,
        about: `As previously stated the site is meant to showcase my skills and projects. A miner's Haven was the first project I started that is listed here, 
        and then it was Kwill and then this site pull it all together. This was my introduction into react and taught what react is good at. I had a lot of structures that were repeated throughout
        the site such as the project cards on the front page and then the project pages themselves. Utilizing react I only had to create them once and then just fill in the information.`,
        challenges: `There were no major challenges except for learning react while developing the site which was only an issue at the start of project afterwards it was smooth sailing.
        The feature most difficult to implement would have to be the lightbox or the transition effects, as they used mutiple of reacts features that are interwoven together.`,
        banner: projectimage1,
        gallery: [{ image: portfolio, caption: "Front page of this website." }]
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
                            <p className="animate-item about">Hello and welcome!</p>
                            <p className="animate-item about">My Name is Kristopher Duffy and I am an aspiring software developer and game developer.
                                        My journey started in middle school when I wanted to learn how to create video games. I started off on a platform called Roblox which made game development easy and accessible
                                to anyone of any age. My first game was a simple platformer where the goal was for the player to climb a tower. After that, I worked on one of my most enjoyable projects: Mining Incremental, a simple incremental game where you have to mine ore to buy upgrades and progress through the world. In highschool, I branched out and learned web development and a bit more about software
                                development; this is where I was exposed to Python as it was the primary language taught at my school. In college I learned more languages, Java, C, C++, C#, and SQL. C# was the only language
                                out of those I just listed I learned completely on my own. It was when I started working on Terraria mods and I wanted to separate from Roblox to make games in unity instead. For my final year in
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
                                <p className="School">School: Bloomsburg University of Pennsylvania</p>
                                <p className="Degree">Degree: Bachelor of Science in Computer Science</p>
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
