import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHeart, FaChevronRight } from 'react-icons/fa';

const Hero = () => {
    return (
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed"
                style={{
                    backgroundImage: "url('https://static.wixstatic.com/media/ba569e_1f3d893964d04622874e890cee5838dd~mv2.jpg/v1/fill/w_980,h_818,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ba569e_1f3d893964d04622874e890cee5838dd~mv2.jpg')"
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40"></div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 z-10 relative text-white text-center md:text-left">
                <div className="max-w-3xl">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-block py-1 px-3 rounded-full bg-secondary/20 border border-secondary text-secondary font-medium text-sm mb-6 backdrop-blur-sm"
                    >
                        Welcome to HOPE for little lives
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-bold font-display leading-tight mb-6"
                    >
                        Providing Holistic Care to <span className="text-secondary">Children</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed max-w-2xl"
                    >
                        "Dedicated to children and guided by the love of Christ. We bring hope through Healthcare, Outreach, Personal Grooming, and Education."
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
                    >
                        <Link
                            to="/donate"
                            className="px-8 py-4 bg-secondary text-dark rounded-full font-bold text-lg hover:bg-yellow-400 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2 group"
                        >
                            <FaHeart className="text-red-700 group-hover:scale-110 transition-transform" /> Donate Now
                        </Link>
                        <Link
                            to="/contact"
                            className="px-8 py-4 bg-white/10 backdrop-blur-md border-2 border-white/30 text-white rounded-full font-bold text-lg hover:bg-white hover:text-primary transition-all flex items-center justify-center gap-2 group"
                        >
                            Get Involved <FaChevronRight className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block"
            >
                <div className="w-8 h-12 border-2 border-white/30 rounded-full flex justify-center pt-2">
                    <div className="w-1.5 h-3 bg-white/60 rounded-full"></div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
