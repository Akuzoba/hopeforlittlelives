import { motion } from 'framer-motion';

const ServiceCard = ({ icon: Icon, title, description, image, delay }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: delay }}
            className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-transparent hover:border-secondary hover:-translate-y-2 transition-all duration-300 group h-full flex flex-col"
        >
            <div className="mb-6 overflow-hidden rounded-xl">
                {image ? (
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300 text-primary text-3xl">
                        <Icon />
                    </div>
                )}
            </div>
            <h3 className="text-xl font-bold font-display text-primary mb-3">{title}</h3>
            <p className="text-gray-600 leading-relaxed mb-4 flex-grow">{description}</p>
            <button className="text-secondary font-semibold text-sm uppercase tracking-wider hover:text-primary transition-colors flex items-center gap-1 group/btn">
                Learn More <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
            </button>
        </motion.div>
    );
};

export default ServiceCard;
