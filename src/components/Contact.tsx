import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiPhone, FiArrowRight } from 'react-icons/fi';

const Contact = () => {
    const socialLinks = [
        { icon: FiGithub, href: "https://github.com/romsae95", label: "GitHub", color: "hover:bg-zinc-800" },
        { icon: FiLinkedin, href: "https://www.linkedin.com/in/alif-haiqal-sharun-95a314161/", label: "LinkedIn", color: "hover:bg-blue-600/20" },
        { icon: FiPhone, href: "tel:+601112912633", label: "Phone", color: "hover:bg-emerald-600/20" },
        { icon: FiMail, href: "mailto:alifhaiqal555@gmail.com", label: "Email", color: "hover:bg-violet-600/20" },
    ];

    return (
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
                {/* Warm Heading */}
                <h2 className="text-4xl md:text-6xl font-bold mb-6">
                    <span className="text-white">Let's Build</span>
                    <br />
                    <span className="text-gradient">Something Great</span>
                </h2>

                {/* Human, Confident Message */}
                <motion.p
                    className="text-zinc-400 text-lg md:text-xl mb-4 max-w-2xl mx-auto leading-relaxed"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    I'm actively seeking <span className="text-violet-400 font-medium">internship opportunities</span> where
                    I can contribute, learn, and grow alongside a passionate team.
                </motion.p>

                <motion.p
                    className="text-zinc-500 text-base mb-12 max-w-lg mx-auto"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    Whether you have a project in mind, a role to fill, or just want to chat about
                    tech, I'd love to hear from you.
                </motion.p>

                {/* Social Links with Hover Colors */}
                <motion.div
                    className="flex justify-center gap-4 mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                >
                    {socialLinks.map((social, index) => (
                        <motion.a
                            key={index}
                            href={social.href}
                            target={social.href.startsWith('http') ? '_blank' : undefined}
                            rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{ y: -6, scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ delay: 0.5 + index * 0.1 }}
                            className={`p-4 rounded-2xl glass-card text-zinc-400 hover:text-white ${social.color} transition-all duration-300`}
                            aria-label={social.label}
                        >
                            <social.icon className="w-6 h-6" />
                        </motion.a>
                    ))}
                </motion.div>

                {/* Primary CTA with Glow */}
                <motion.a
                    href="mailto:amir.mudzir@s.unikl.edu.my"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="group relative inline-flex items-center gap-3 px-10 py-5 rounded-full font-semibold text-lg overflow-hidden"
                >
                    {/* Gradient Background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-purple-600 to-violet-600 bg-[length:200%_100%] group-hover:animate-gradient-x" />

                    {/* Glow Effect */}
                    <div className="absolute inset-0 rounded-full shadow-lg shadow-violet-500/30 group-hover:shadow-violet-500/50 transition-shadow duration-300" />

                    {/* Content */}
                    <span className="relative z-10 text-white flex items-center gap-3">
                        <FiMail className="w-5 h-5" />
                        Get In Touch
                        <motion.span
                            className="inline-block"
                            animate={{ x: [0, 4, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            <FiArrowRight className="w-5 h-5" />
                        </motion.span>
                    </span>
                </motion.a>

                {/* Contact Details with Warmth */}
                <motion.div
                    className="mt-14 space-y-2"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                >
                    <p className="text-zinc-400 text-sm">
                        <span className="text-violet-400">✉</span> alifhaiqal555@gmail.com
                    </p>
                    <p className="text-zinc-500 text-sm">
                        <span className="text-emerald-400">✆</span> +60 11-12912633
                    </p>
                </motion.div>

                {/* Closing Line */}
                <motion.p
                    className="mt-10 text-zinc-600 text-sm italic"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 0.6 }}
                >
                    "Great things are built by those who start."
                </motion.p>
            </motion.div>
        </div>
    );
};

export default Contact;
