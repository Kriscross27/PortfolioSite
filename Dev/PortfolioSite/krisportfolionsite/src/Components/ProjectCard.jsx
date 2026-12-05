import React from 'react'
import { Link } from 'react-router-dom';

export const ProjectCard = ({ project, onImageClick}) => {
    return (
        <div className="ProjectCard">
            <img src={project.image} alt="Image from a project" onClick={() => onImageClick(project.image)}></img>
            <div>
                <h3>{project.name}</h3>
                <p>👥 Team Size: {project.teamsize}</p>
                <p>🚀 Status: {project.status}</p>
                <p>📅 Timeline: {project.startDate} - {project.endDate}</p>
                <div>
                    <a href={project.github} target="_blank" rel="noreferrer">GitHub: {project.name}</a>
                </div>
                <Link to={`/project/${project.id}`} className="moreInfo">More Info</Link>
            </div>
        </div>
    )
}