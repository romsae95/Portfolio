import { motion } from 'framer-motion';
import Projects from '../components/Projects';

const ProjectsSection = () => {
    return (
        <section
            id="projects"
            className="relative min-h-screen flex items-center justify-center py-32 overflow-hidden"
            style={{
                background: 'linear-gradient(180deg, #0a0a0a 0%, #1a0a2e 15%, #2d1b4e 50%, #1a0a2e 85%, #0a0a0a 100%)'
            }}
        >
            {/* Animated Background Orbs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[100px]"
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-violet-500/15 rounded-full blur-[80px]"
                />
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-neutral-950 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-neutral-950 to-transparent" />
            </div>

            {/* Ribbon Banner */}
            <motion.div
                initial={{ x: '-100%', opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 20,
                    delay: 0.2
                }}
                className="absolute top-16 left-0 right-0 z-10 overflow-hidden pointer-events-none"
            >
                <div className="relative">
                    {/* Main Ribbon */}
                    <div
                        className="ribbon-banner py-3 px-8 transform -rotate-2"
                        style={{
                            background: 'linear-gradient(90deg, #7c3aed 0%, #a855f7 25%, #7c3aed 50%, #a855f7 75%, #7c3aed 100%)',
                            backgroundSize: '200% 100%',
                            boxShadow: '0 4px 20px rgba(139, 92, 246, 0.4), 0 0 40px rgba(139, 92, 246, 0.2)',
                        }}
                    >
                        <div className="flex items-center justify-center gap-4">
                            <span className="text-2xl">✦</span>
                            <span
                                className="text-white font-bold text-lg md:text-xl tracking-[0.3em] uppercase"
                                style={{ textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}
                            >
                                Featured Projects
                            </span>
                            <span className="text-2xl">✦</span>
                            <span className="hidden md:inline text-white/60 mx-4">•</span>
                            <span
                                className="hidden md:inline text-white font-bold text-lg md:text-xl tracking-[0.3em] uppercase"
                                style={{ textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}
                            >
                                Featured Projects
                            </span>
                            <span className="hidden md:inline text-2xl">✦</span>
                        </div>
                    </div>

                    {/* Ribbon Shadow/Depth Layer */}
                    <div
                        className="absolute -bottom-1 left-0 right-0 h-2 opacity-30"
                        style={{
                            background: 'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, transparent 100%)'
                        }}
                    />
                </div>
            </motion.div>

            {/* Projects Content */}
            <div className="relative z-0 mt-8">
                <Projects />
            </div>
        </section>
    );
};

export default ProjectsSection;
