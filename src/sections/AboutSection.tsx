import About from '../components/About';

const AboutSection = () => {
    return (
        <section
            id="about"
            className="relative min-h-screen flex items-center justify-center py-24"
        >
            {/* Background accent */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-0 w-64 h-64 bg-violet-600/5 rounded-full blur-3xl -translate-y-1/2" />
                <div className="absolute top-1/3 right-0 w-80 h-80 bg-cyan-600/5 rounded-full blur-3xl" />
            </div>

            <About />
        </section>
    );
};

export default AboutSection;
