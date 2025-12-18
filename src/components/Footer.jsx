import { Link } from 'react-router-dom';
import { contactInfo, navLinks } from '../data/dummyData';
import { FaFacebook, FaTwitter, FaInstagram, FaPaperPlane } from 'react-icons/fa';
import logo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer className="bg-primary text-white pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    {/* Brand & About */}
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="inline-block mb-4">
                            <img src={logo} alt="HOPE Logo" className="h-16 w-auto bg-white rounded-lg p-1" />
                        </Link>
                        <p className="text-gray-300 text-sm leading-relaxed mb-6">
                            Bringing HOPE to little lives and their families through Healthcare, Outreach, Personal Grooming, and Education.
                        </p>
                        <div className="flex gap-4">
                            <a href={contactInfo.socials.facebook} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors"><FaFacebook /></a>
                            <a href={contactInfo.socials.twitter} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors"><FaTwitter /></a>
                            <a href={contactInfo.socials.instagram} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors"><FaInstagram /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-display font-bold text-lg mb-6 text-secondary">Quick Links</h3>
                        <ul className="space-y-3">
                            {navLinks.map(link => (
                                <li key={link.name}>
                                    <Link to={link.path} className="text-gray-300 hover:text-secondary transition-colors text-sm">{link.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="font-display font-bold text-lg mb-6 text-secondary">Contact Us</h3>
                        <ul className="space-y-4 text-gray-300 text-sm">
                            <li>
                                <strong className="block text-white mb-1">Phone:</strong>
                                {contactInfo.phone}
                            </li>
                            <li>
                                <strong className="block text-white mb-1">Address:</strong>
                                {contactInfo.address}
                            </li>
                            <li>
                                <strong className="block text-white mb-1">Email:</strong>
                                {contactInfo.email}
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="font-display font-bold text-lg mb-6 text-secondary">Newsletter</h3>
                        <p className="text-gray-300 text-sm mb-4">Subscribe to receive updates on our projects and outreach.</p>
                        <form className="flex flex-col gap-3">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-secondary transition-colors"
                            />
                            <button type="button" className="bg-secondary hover:bg-yellow-500 text-dark font-bold py-3 rounded-lg transition-colors flex justify-center items-center gap-2">
                                Subscribe <FaPaperPlane className="text-xs" />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm">
                    <p>&copy; {new Date().getFullYear()} HOPE for little lives. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
