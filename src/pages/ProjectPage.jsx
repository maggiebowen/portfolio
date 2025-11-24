import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';

const ProjectPage = () => {
    const { id } = useParams();

    return (
        <div className="min-h-screen bg-background text-white">
            <Header />
            <div className="max-w-7xl mx-auto px-6 py-20">
                <Link to="/" className="text-secondary hover:text-white mb-8 block">← Back to Home</Link>
                <h1 className="text-6xl font-bold mb-8">Project {id}</h1>
                <div className="aspect-video bg-surface rounded-2xl mb-12"></div>
                <p className="text-xl text-secondary max-w-2xl">
                    Detailed case study content for project {id} would go here.
                    Describing the challenge, solution, and impact.
                </p>
            </div>
        </div>
    );
};

export default ProjectPage;
