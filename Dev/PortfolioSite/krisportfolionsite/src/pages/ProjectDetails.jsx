import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './ProjectDetails.css';

export const ProjectDetails = ({ projects, onImageClick }) => {
    const { projectId } = useParams();

    const project = projects.find((p) => p.id === projectId);

    if (!project) return <h2>Project not found!</h2>;

    return (
        <div className="projectDetails">
            <Link to="/" className="back-btn">← Back to Portfolio</Link>
            {/*<section className="banner">
                <h1>{project.name}</h1>
                <img src={project.image} alt="Image from project" onClick={()=> onImageClick(project.image)}></img>
            </section>*/}
            <section className="gallery">
                {project.gallery.map((item, index) => (
                    <figure key={index} className="gallerycard">
                        <img src={item.image} alt={item.caption} onClick={() => onImageClick(item.image)} />
                        <figcaption>{item.caption}</figcaption>
                    </figure>
                )

                )}
            </section>
            <section className="projectPurpose">
                <h2>Purpose</h2>
                <p>{ project.purpose }</p>
            </section>
            <section className="projectAbout">
                <h2>About</h2>
                <p>{project.about}</p>
            </section>
            <section className="projectChallenges">
                <h2>Challenges</h2>
                <p>{project.challenges}</p>
            </section>
        </div>
    );
};