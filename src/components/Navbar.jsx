import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navLinks } from '../data/dummyData';
import { FaBars, FaTimes, FaHeart } from 'react-icons/fa';
import classNames from 'classnames';
import logo from '../assets/logo.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navClass = classNames(
        'fixed w-full z-50 transition-all duration-300 ease-in-out',
        {
            'bg-white shadow-md py-2': isScrolled || location.pathname !== '/',
            'bg-transparent py-4 text-white': !isScrolled && location.pathname === '/',
        }
    );

    const linkClass = (path) =>
        classNames('font-medium hover:text-secondary transition-colors duration-300 relative group', {
            'text-gray-800': isScrolled || location.pathname !== '/',
            'text-white': !isScrolled && location.pathname === '/',
        });

    return (
        <nav className={navClass}>
            <div className="container mx-auto px-4 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 font-display font-bold text-2xl tracking-tighter">
                    <img src={logo} alt="HOPE Logo" className="h-12 w-auto" />
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={linkClass(link.path)}
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                    ))}
                    <Link
                        to="/donate"
                        className="bg-secondary hover:bg-yellow-500 text-white px-6 py-2 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg flex items-center gap-2"
                    >
                        <FaHeart /> Donate
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button
                        onClick={toggleMenu}
                        className={classNames('text-2xl focus:outline-none', {
                            'text-gray-800': isScrolled || location.pathname !== '/',
                            'text-white': !isScrolled && location.pathname === '/',
                        })}
                    >
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-xl animate-fade-in-down">
                    <div className="flex flex-col py-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className="px-6 py-3 text-gray-800 hover:bg-gray-50 hover:text-secondary font-medium border-b border-gray-100 last:border-none"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            to="/donate"
                            onClick={() => setIsOpen(false)}
                            className="mx-6 mt-4 bg-secondary text-white py-3 rounded-lg text-center font-bold flex justify-center items-center gap-2"
                        >
                            <FaHeart /> Donate Now
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
