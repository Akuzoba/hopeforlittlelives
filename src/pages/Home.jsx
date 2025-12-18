import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import ProjectCard from '../components/ProjectCard';
import VideoCard from '../components/VideoCard';
import { services, projects, team, videos } from '../data/dummyData';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaHandHoldingHeart } from 'react-icons/fa';

const Home = () => {
    return (
        <div className="overflow-hidden">
            <Hero />

            {/* Intro Mission Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-primary font-display font-bold text-3xl md:text-5xl mb-6"
                        >
                            Bringing <span className="text-secondary">HOPE</span> to Little Lives
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-gray-600 text-lg leading-relaxed mb-10"
                        >
                            HOPE for little lives is a non-profit organization bringing HOPE to little lives & their families through Healthcare, Outreach, Personal Grooming, and Education. We believe every child deserves a chance at a healthy, happy future.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            <Link to="/about" className="text-primary font-bold border-b-2 border-secondary pb-1 hover:text-secondary transition-colors">
                                Read Our Full Story
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-24 bg-light relative">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <span className="text-secondary font-bold tracking-widest uppercase text-sm">What We Do</span>
                        <h2 className="text-4xl font-display font-bold text-primary mt-2">Our Core Pillars</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {services.map((service, index) => (
                            <ServiceCard key={service.id} {...service} delay={index * 0.1} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Projects Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div>
                            <span className="text-secondary font-bold tracking-widest uppercase text-sm">Recent Impacts</span>
                            <h2 className="text-4xl font-display font-bold text-primary mt-2">Our Latest Projects</h2>
                        </div>
                        <Link to="/projects" className="px-6 py-3 border border-primary text-primary rounded-full hover:bg-primary hover:text-white transition-all font-semibold">
                            View All Projects
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {projects.slice(0, 8).map((project, index) => (
                            <ProjectCard key={project.id} {...project} delay={index * 0.2} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Media & Resources Section */}
            <section className="py-24 bg-light">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <span className="text-secondary font-bold tracking-widest uppercase text-sm">Media & Resources</span>
                        <h2 className="text-4xl font-display font-bold text-primary mt-2">Watch Our Impact</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {videos.map((video, index) => (
                            <VideoCard key={video.id} {...video} delay={index * 0.2} />
                        ))}
                    </div>
                </div>
            </section>





            {/* CTA Section */}
            <section className="py-24 bg-primary text-white text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="container mx-auto bg-transparent relative z-10">
                    <FaHandHoldingHeart className="text-6xl text-secondary mx-auto mb-6" />
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Join Us in Making a Difference</h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
                        Your support can change a child's life forever. Partner with us today to provide healthcare and education to those who need it most.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <Link to="/donate" className="bg-secondary text-dark px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-primary transition-all shadow-xl transform hover:-translate-y-1">
                            Donate Now
                        </Link>
                        <Link to="/contact" className="bg-transparent border-2 border-white/30 px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-primary transition-all">
                            Become a Volunteer
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
