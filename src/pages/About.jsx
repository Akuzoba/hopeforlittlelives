import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

const About = () => {
    return (
        <div className="pt-20">
            {/* Header */}
            <section className="bg-primary text-white py-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <h1 className="text-4xl md:text-6xl font-bold font-display mb-4">About Us</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">Founded on faith, driven by compassion.</p>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                        <div className="md:w-1/2">
                            <motion.img
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                src="https://static.wixstatic.com/media/11062b_4b7c9a8e48334d5aad2fd274fddba3bc~mv2.jpg/v1/fill/w_1920,h_878,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/11062b_4b7c9a8e48334d5aad2fd274fddba3bc~mv2.jpg"
                                alt="Children smiling"
                                className="rounded-2xl shadow-xl w-full h-[500px] object-cover"
                            />
                        </div>
                        <div className="md:w-1/2">
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-2 block">Our Story</span>
                                <h2 className="text-3xl md:text-4xl font-bold font-display text-primary mb-6">A Mission of Love and Hope</h2>
                                <p className="text-gray-600 leading-relaxed mb-6">
                                    HOPE for little lives is a non-profit organization dedicated to bringing hope to children and their families. Our mission is holistic, covering Healthcare, skills Outreach, Personal grooming, and Education (H.O.P.E).
                                </p>
                                <p className="text-gray-600 leading-relaxed mb-8">
                                    We believe that every child is a gift and deserves the opportunity to thrive, regardless of their background. Guided by the love of Christ, we venture into communities to provide surgical care, educational resources, and health education to those who need it most.
                                </p>

                                <div className="bg-light p-6 rounded-lg border-l-4 border-secondary">
                                    <FaQuoteLeft className="text-secondary text-2xl mb-2" />
                                    <p className="text-primary italic font-medium">
                                        "At our core, we're dedicated to children and guided by the love of Christ."
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-20 bg-light">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold font-display text-primary">Our Core Values</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        {['Compassion', 'Integrity', 'Excellence'].map((value, i) => (
                            <motion.div
                                key={value}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="bg-white p-8 rounded-xl shadow-md"
                            >
                                <h3 className="text-xl font-bold text-secondary mb-3">{value}</h3>
                                <p className="text-gray-600 text-sm">We are driven by {value.toLowerCase()} in everything we do, ensuring that our impact is lasting and meaningful.</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
