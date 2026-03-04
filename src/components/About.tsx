import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiCode, FiBriefcase, FiTarget, FiAward } from 'react-icons/fi';

const About = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const storyBlocks = [
        {
            icon: FiTarget,
            label: "Focus",
            content: (
                <>
                    Final Year <span className="text-violet-400 font-medium">Software Engineering</span> student at{' '}
                    <span className="text-white font-medium">Universiti Kuala Lumpur MIIT</span>,
                    driven by a passion for building things that matter.
                </>
            ),
        },
        {
            icon: FiCode,
            label: "Craft",
            content: (
                <>
                    Experienced in <span className="text-cyan-400 font-medium">Flutter</span> frontends,{' '}
                    <span className="text-purple-400 font-medium">Python</span> backends, and{' '}
                    <span className="text-pink-400 font-medium">Firebase</span> integration.
                    I build full-stack applications that are both functional and delightful.
                </>
            ),
        },
        {
            icon: FiBriefcase,
            label: "Vision",
            content: (
                <>
                    Combining <span className="text-violet-400 font-medium">modern mobile technologies</span> with{' '}
                    <span className="text-cyan-400 font-medium">applied AI</span> to create
                    innovative solutions that solve <span className="text-white font-medium">real world problems</span>.
                </>
            ),
        },
    ];

    const skills = [
        { category: "Frontend", skills: "Dart, React.js, HTML, CSS, JavaScript", color: "from-violet-500 to-purple-500" },
        { category: "Backend", skills: "Python, Java", color: "from-cyan-500 to-blue-500" },
        { category: "Database", skills: "Firebase, MySQL", color: "from-orange-500 to-red-500" },
        { category: "AI/ML", skills: "TensorFlow, Keras, CNN, YOLO", color: "from-pink-500 to-rose-500" },
        { category: "Mobile", skills: "Flutter", color: "from-blue-500 to-indigo-500" },
        { category: "Tools", skills: "Git, GitHub, Figma, VS Code", color: "from-emerald-500 to-teal-500" },
    ];

    return (
        <div ref={ref} className="max-w-5xl mx-auto px-6 md:px-12">
            {/* Section Heading */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="mb-16"
            >
                <h2 className="text-4xl md:text-6xl font-bold mb-4">
                    <span className="text-white">The </span>
                    <span className="text-gradient">Story</span>
                </h2>
                <motion.div
                    className="w-32 h-1.5 bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500 rounded-full"
                    initial={{ scaleX: 0, originX: 0 }}
                    animate={isInView ? { scaleX: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.3 }}
                />
            </motion.div>

            {/* Story Blocks with Timeline */}
            <div className="relative">
                {/* Vertical Accent Line */}
                <motion.div
                    className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 via-purple-500 to-transparent hidden md:block"
                    initial={{ scaleY: 0, originY: 0 }}
                    animate={isInView ? { scaleY: 1 } : {}}
                    transition={{ duration: 1, delay: 0.4 }}
                />

                <div className="space-y-8 md:pl-16">
                    {storyBlocks.map((block, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -30 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
                            className="relative group"
                        >
                            {/* Icon Marker */}
                            <div className="hidden md:flex absolute -left-16 top-1 w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 border border-violet-500/30 items-center justify-center group-hover:border-violet-400/50 transition-colors">
                                <block.icon className="w-5 h-5 text-violet-400" />
                            </div>

                            {/* Content Card */}
                            <div className="glass-card p-6 rounded-2xl group-hover:border-violet-500/30 transition-all duration-300">
                                <span className="text-xs font-semibold uppercase tracking-wider text-violet-400 mb-3 block">
                                    {block.label}
                                </span>
                                <p className="text-lg md:text-xl text-zinc-300 leading-relaxed">
                                    {block.content}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Skills Grid with Color Coding */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.8 }}
                className="mt-20"
            >
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
                        <FiAward className="w-4 h-4 text-white" />
                    </span>
                    Technical Arsenal
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {skills.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.4, delay: 0.9 + index * 0.08 }}
                            whileHover={{ scale: 1.03, y: -2 }}
                            className="group glass-card p-5 rounded-xl cursor-default"
                        >
                            <div className={`text-sm font-semibold mb-2 bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                                {item.category}
                            </div>
                            <div className="text-sm text-zinc-400 group-hover:text-zinc-300 transition-colors">
                                {item.skills}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Education with Enhanced Visual */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 1 }}
                className="mt-16"
            >
                <div className="relative glass-card p-8 rounded-2xl overflow-hidden group">
                    {/* Background Accent */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-violet-500/10 to-transparent rounded-bl-full" />

                    <div className="relative flex items-start gap-5">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shrink-0 shadow-lg shadow-violet-500/25">
                            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                            </svg>
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-white mb-1">Bachelor of IT (Hons) in Software Engineering</h4>
                            <p className="text-violet-400 font-medium text-lg">Universiti Kuala Lumpur MIIT</p>
                            <div className="flex items-center gap-4 mt-3 text-zinc-500">
                                <span className="flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                    2023 - 2026
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-violet-500" />
                                    CGPA: 3.30
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default About;
