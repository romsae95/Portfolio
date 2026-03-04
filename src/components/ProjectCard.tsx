import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { FiExternalLink, FiGithub, FiChevronDown } from 'react-icons/fi';
import type { Project } from '../data/projects';

interface ProjectCardProps {
    project: Project;
    index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const handleCardClick = () => {
        setIsExpanded(!isExpanded);
    };

    return (
        <motion.article
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.25, 0.46, 0.45, 0.94]
            }}
            whileHover={{
                y: -12,
                scale: 1.02,
                transition: { duration: 0.3, ease: "easeOut" }
            }}
            className="group relative cursor-pointer"
            onClick={handleCardClick}
        >
            {/* Glow Effect on Hover */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-purple-600 rounded-3xl opacity-0 group-hover:opacity-75 blur-xl transition-all duration-500 group-hover:duration-300" />

            {/* Card Container */}
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 group-hover:border-violet-500/50 transition-all duration-300 shadow-xl shadow-purple-900/20">

                {/* Card Header with Image or Gradient */}
                <div className="h-48 relative overflow-hidden">
                    {/* Project Image or Animated gradient background */}
                    {project.image ? (
                        <img
                            src={project.image}
                            alt={project.title}
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    ) : (
                        <>
                            <div
                                className="absolute inset-0 bg-gradient-to-br from-violet-600/30 via-purple-600/20 to-fuchsia-600/30"
                            />
                            <motion.div
                                className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(168,85,247,0.4),transparent_50%)]"
                                animate={{
                                    opacity: [0.5, 0.8, 0.5]
                                }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            />
                        </>
                    )}

                    {/* Overlay for better text/button visibility on images */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

                    {/* Decorative sparkles */}
                    <div className="absolute top-6 left-6 w-2 h-2 bg-white/40 rounded-full animate-pulse" />
                    <div className="absolute top-12 left-16 w-1 h-1 bg-violet-300/60 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
                    <div className="absolute bottom-12 right-12 w-1.5 h-1.5 bg-purple-300/50 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />

                    {/* Action buttons */}
                    <div className="absolute top-4 right-4 flex gap-3">
                        {project.github && (
                            <motion.a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.15, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                                className="p-2.5 rounded-xl bg-white/15 backdrop-blur-md text-white/80 hover:text-white hover:bg-white/25 transition-all duration-200 border border-white/10"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <FiGithub className="w-5 h-5" />
                            </motion.a>
                        )}
                        {project.link && (
                            <motion.a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.15, rotate: -5 }}
                                whileTap={{ scale: 0.9 }}
                                className="p-2.5 rounded-xl bg-white/15 backdrop-blur-md text-white/80 hover:text-white hover:bg-white/25 transition-all duration-200 border border-white/10"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <FiExternalLink className="w-5 h-5" />
                            </motion.a>
                        )}
                    </div>

                    {/* Project Number */}
                    <div className="absolute bottom-4 left-4">
                        <span className="text-7xl font-bold text-white/10 group-hover:text-white/25 transition-all duration-300 group-hover:scale-110 inline-block">
                            {String(project.id).padStart(2, '0')}
                        </span>
                    </div>
                </div>

                {/* Card Content */}
                <div className="p-6 bg-gradient-to-b from-transparent to-black/20">
                    {/* Title with expand indicator */}
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-xl font-semibold text-white group-hover:text-violet-300 transition-colors duration-300">
                            {project.title}
                        </h3>
                        <motion.div
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-violet-400"
                        >
                            <FiChevronDown className="w-5 h-5" />
                        </motion.div>
                    </div>

                    {/* Click hint when collapsed */}
                    {!isExpanded && (
                        <p className="text-violet-400/70 text-xs mb-4 italic">
                            Click to reveal description
                        </p>
                    )}

                    {/* Expandable Description & Tech Stack */}
                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                className="overflow-hidden"
                            >
                                <p className="text-zinc-300 text-sm leading-relaxed mb-5">
                                    {project.description}
                                </p>

                                {/* Tech Stack Section */}
                                <div className="mb-4 pt-4 border-t border-white/10">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-violet-400">
                                            Tech Stack
                                        </span>
                                        <div className="flex-1 h-px bg-gradient-to-r from-violet-500/50 to-transparent" />
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {project.technologies.map((tech, techIndex) => (
                                            <motion.span
                                                key={techIndex}
                                                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                                transition={{ delay: 0.05 * techIndex, duration: 0.2 }}
                                                className="px-3 py-1.5 text-xs font-medium rounded-lg bg-gradient-to-r from-violet-600/30 to-purple-600/30 text-violet-200 border border-violet-400/40 hover:border-violet-300/60 hover:bg-violet-500/40 hover:scale-105 transition-all duration-200 shadow-lg shadow-violet-500/10"
                                            >
                                                {tech}
                                            </motion.span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Technology Tags - shown when collapsed */}
                    {!isExpanded && (
                        <div className="flex flex-wrap gap-2">
                            {project.technologies.slice(0, 3).map((tech, techIndex) => (
                                <motion.span
                                    key={techIndex}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 * techIndex }}
                                    className="px-3 py-1.5 text-xs font-medium rounded-full bg-gradient-to-r from-violet-500/20 to-purple-500/20 text-violet-300 border border-violet-500/30 hover:border-violet-400/50 hover:bg-violet-500/30 transition-all duration-200"
                                >
                                    {tech}
                                </motion.span>
                            ))}
                            {project.technologies.length > 3 && (
                                <span className="px-3 py-1.5 text-xs font-medium text-violet-400/70">
                                    +{project.technologies.length - 3} more
                                </span>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </motion.article>
    );
};

export default ProjectCard;
