import React from "react";

function Projects() {
    return (
        <section className="projects">
            <h2>My Projects</h2>
            <div className="cards">
                <div className="card">
                    <h3>Rachy Boutique Fashion</h3>
                    <p>A modern e-commerce fashion website with a clean design.</p>
                    <span>HTML | CSS | Responsive Design</span>
                </div>
                <div className="card">
                    <h3>Vid Oral Exam</h3>
                    <p>An interactive video-based examination platform built with React.</p>
                    <span>React | JavaScript | Video API</span>
                </div>
                <div className="card">
                    <h3>BuildLink</h3>
                    <p>A professional link-building tool developed with React and CSS.</p>
                    <span>React | CSS | JavaScript</span>
                </div>
                <div className="card">
                    <h3>Quotes Website</h3>
                    <p>A motivational quotes platform that delivers daily inspiration.</p>
                    <span>TypeScript | Vue</span>
                </div>
            </div>
        </section>
    );
}

export default Projects;
