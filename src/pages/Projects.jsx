import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/dummyData';

const Projects = () => {
    return (
        <div className="pt-20">
            <section className="bg-primary text-white py-20 text-center relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <h1 className="text-4xl md:text-6xl font-bold font-display mb-4">Our Projects</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">Impactful initiatives transforming lives across Ghana.</p>
                </div>
            </section>

            <section className="py-20 bg-light">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {projects.map((project, index) => (
                            <ProjectCard key={project.id} {...project} delay={index * 0.1} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Projects;
