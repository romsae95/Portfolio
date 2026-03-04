import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';

const Projects = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <div ref={ref} className="max-w-7xl mx-auto px-6 md:px-12 pt-8">
            {/* Subtitle - Ribbon handles main title */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                className="text-center mb-12"
            >
                <p className="text-zinc-300 text-lg max-w-2xl mx-auto leading-relaxed">
                    A selection of projects showcasing my expertise in building
                    <span className="text-violet-400 font-medium"> modern</span>,
                    <span className="text-purple-400 font-medium"> scalable</span>, and
                    <span className="text-fuchsia-400 font-medium"> user-centric</span> applications.
                </p>
            </motion.div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                {projects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </div>
        </div>
    );
};

export default Projects;
