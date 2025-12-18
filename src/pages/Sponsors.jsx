import { motion } from 'framer-motion';
import { sponsors } from '../data/dummyData';

const Sponsors = () => {
    return (
        <div className="pt-20">
            <section className="bg-primary text-white py-20 text-center relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <h1 className="text-4xl md:text-6xl font-bold font-display mb-4">Our Partners</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">Collaboration is at the heart of our impact.</p>
                </div>
            </section>

            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold font-display text-primary mb-6">Trusted by Leading Organizations</h2>
                        <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
                            We are incredibly grateful to our sponsors and partners who make our mission possible. Their support enables us to provide life-saving surgeries, education, and hope to children across Ghana.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
                        {sponsors.map((sponsor, index) => (
                            <motion.div
                                key={sponsor.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-10 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center justify-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                            >
                                <div className="h-40 w-full flex items-center justify-center mb-6 p-4">
                                    <img
                                        src={sponsor.logo}
                                        alt={sponsor.name}
                                        className="max-h-full max-w-full object-contain"
                                    />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 text-center font-display">{sponsor.name}</h3>
                                <div className="w-12 h-1 bg-secondary rounded-full mt-4"></div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-20 text-center bg-gray-50 p-12 rounded-3xl">
                        <h3 className="text-2xl font-bold text-primary mb-4">Interested in Partnering With Us?</h3>
                        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">Join us in making a difference. We are always looking for organizations that share our vision for a better future for children.</p>
                        <a href="/contact" className="inline-block px-8 py-4 bg-secondary text-white font-bold rounded-full hover:bg-yellow-500 transition-colors shadow-lg">
                            Become a Sponsor
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Sponsors;
