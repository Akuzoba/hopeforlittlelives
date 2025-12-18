import { motion } from 'framer-motion';
import { FaMapMarkerAlt } from 'react-icons/fa';

const ProjectCard = ({ title, location, image, description, delay }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: delay }}
            className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
        >
            <div className="relative overflow-hidden h-64">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <button className="text-white bg-secondary px-4 py-2 rounded-lg font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        View Details
                    </button>
                </div>
            </div>
            <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-accent mb-3">
                    <FaMapMarkerAlt className="text-secondary" />
                    <span>{location}</span>
                </div>
                <h3 className="text-xl font-bold font-display text-primary mb-2 group-hover:text-secondary transition-colors">{title}</h3>
                <p className="text-gray-600 line-clamp-3 mb-4 text-sm">{description}</p>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
