import { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Navbar.module.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: 'Home', path: '#home' },
        { name: 'About', path: '#about' },
        { name: 'Artist', path: '#artist' },
        { name: 'Services', path: '#services' },
        { name: 'Gallery', path: '#gallery' },
        { name: 'Workshops', path: '#workshops' },
        { name: 'Events', path: '#events' },
    ];

    return (
        <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                {/* Logo Area */}
                <a href="#home" className={styles.logo}>
                    <span className={styles.logoText}>Organic</span>
                    <span className={styles.logoAccent}>Strokes</span>
                </a>

                {/* Desktop Navigation */}
                <nav className={styles.desktopNav}>
                    <ul className={styles.navLinks}>
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a href={link.path} className={styles.navLink}>
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* CTA Button (Desktop) */}
                <div className={styles.ctaWrapper}>
                    <a href="#contact" className={styles.bookBtn}>Book Now</a>
                </div>

                {/* Mobile Menu Toggle */}
                <button className={styles.menuToggle} onClick={toggleMenu} aria-label="Toggle menu">
                    {isOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>

            {/* Mobile NavigationOverlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className={styles.mobileNav}
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: "tween", duration: 0.4 }}
                    >
                        <ul className={styles.mobileLinks}>
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.path}
                                        className={styles.mobileLink}
                                        onClick={toggleMenu}
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                            <li>
                                <a href="#contact" className={styles.mobileCta} onClick={toggleMenu}>
                                    Book Appointment
                                </a>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
