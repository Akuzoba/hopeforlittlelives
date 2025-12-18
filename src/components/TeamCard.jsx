import { motion } from 'framer-motion';
import { FaLinkedinIn, FaTwitter, FaEnvelope } from 'react-icons/fa';

const TeamCard = ({ name, role, image, bio, delay }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: delay }}
            className="bg-white rounded-xl overflow-hidden shadow-lg group hover:shadow-2xl transition-all duration-300"
        >
            <div className="h-80 overflow-hidden relative">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <a href="#" className="w-10 h-10 rounded-full bg-white text-primary flex items-center justify-center hover:bg-secondary hover:text-white transition-colors"><FaLinkedinIn /></a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white text-primary flex items-center justify-center hover:bg-secondary hover:text-white transition-colors"><FaTwitter /></a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white text-primary flex items-center justify-center hover:bg-secondary hover:text-white transition-colors"><FaEnvelope /></a>
                </div>
            </div>
            <div className="p-6 text-center">
                <h3 className="text-xl font-bold font-display text-primary">{name}</h3>
                <p className="text-secondary font-medium text-sm uppercase tracking-wide mb-3">{role}</p>
                <p className="text-gray-500 text-sm">{bio}</p>
            </div>
        </motion.div>
    );
};

export default TeamCard;
