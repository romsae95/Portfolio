import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <div className="flex flex-col items-center justify-center text-center px-6">
            {/* Profile Image with Animated Gradient Ring */}
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="relative mb-10"
            >
                {/* Outer Animated Gradient Ring */}
                <motion.div
                    className="absolute -inset-3 rounded-full"
                    style={{
                        background: 'conic-gradient(from 0deg, #8b5cf6, #06b6d4, #a855f7, #ec4899, #8b5cf6)',
                        padding: '3px',
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                    <div className="w-full h-full rounded-full bg-neutral-950" />
                </motion.div>

                {/* Pulsing Glow */}
                <motion.div
                    className="absolute -inset-6 rounded-full bg-violet-500/30 blur-2xl -z-10"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Profile Image */}
                <div className="relative w-44 h-44 md:w-52 md:h-52 rounded-full overflow-hidden border-4 border-neutral-900">
                    <img
                        src="/profile.png"
                        alt="Alif Haiqal bin Sharun"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face';
                        }}
                    />
                </div>
            </motion.div>

            {/* Name Headline with Stagger */}
            <motion.h1
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight"
            >
                <span className="text-gradient">Alif Haiqal</span>
            </motion.h1>

            {/* Tagline with Keyword Emphasis */}
            <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-xl md:text-2xl text-zinc-400 font-light max-w-2xl leading-relaxed"
            >
                <span className="text-zinc-500">Software Engineering Student</span>
                <span className="mx-3 text-zinc-600">•</span>
                <motion.span
                    className="inline-block text-violet-400 font-medium"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 400 }}
                >
                    Full-Stack Builder
                </motion.span>
                <span className="mx-3 text-zinc-600">•</span>
                <motion.span
                    className="inline-block relative"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 400 }}
                >
                    <span className="text-cyan-400 font-medium">AI and Mobile</span>
                    <motion.span
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-violet-400 rounded-full"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 1.2, duration: 0.5 }}
                    />
                </motion.span>
            </motion.div>

            {/* Subtle Tagline */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.8 }}
                className="mt-6 text-zinc-500 text-sm md:text-base max-w-md"
            >
                Crafting scalable solutions where technology meets real-world impact.
            </motion.p>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="flex flex-col items-center gap-3"
                >
                    <span className="text-xs font-medium tracking-[0.2em] uppercase text-zinc-600">
                        Explore
                    </span>
                    <div className="w-6 h-10 rounded-full border-2 border-zinc-700 flex justify-center pt-2">
                        <motion.div
                            className="w-1.5 h-1.5 rounded-full bg-violet-500"
                            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default Hero;
