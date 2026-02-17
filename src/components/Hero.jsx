import { motion } from 'framer-motion';
import Button from './Button';
import styles from './Hero.module.css';
import { HERO_IMAGE } from '../constants/images';
import { FaArrowDown } from 'react-icons/fa';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.container}>
                {/* Left Content (Text) */}
                <motion.div
                    className={styles.contentLeft}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <motion.span
                        className={styles.eyebrow}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                    >
                        EST. 2024
                    </motion.span>

                    <h1 className={styles.title}>
                        <span className={styles.titleLine}>Organic</span>
                        <span className={styles.titleLineAccent}>Strokes</span>
                    </h1>

                    <motion.p
                        className={styles.description}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 1 }}
                    >
                        Elevating the ancient art of Mehndi for the modern bride.
                        Intricate artistry, timeless tradition, and a touch of luxury.
                    </motion.p>

                    <motion.div
                        className={styles.ctaGroup}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                    >
                        <a href="#contact">
                            <Button variant="primary">Book Session</Button>
                        </a>
                        <a href="#gallery">
                            <Button variant="secondary" className={styles.galleryBtn}>View Works</Button>
                        </a>
                    </motion.div>
                </motion.div>

                {/* Right Content (Image) */}
                <motion.div
                    className={styles.imageWrapper}
                    initial={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
                    animate={{ opacity: 1, clipPath: "inset(0 0 0 0)" }}
                    transition={{ duration: 1.2, ease: "circOut" }}
                >
                    <div
                        className={styles.heroImage}
                        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
                    />
                    <div className={styles.imageOverlay} />

                    {/* Floating Badge */}
                    <motion.div
                        className={styles.badge}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 1, duration: 0.8, type: "spring" }}
                    >
                        <div className={styles.badgeText}>
                            PREMIUM ARTISTRY
                        </div>
                    </motion.div>
                </motion.div>

                {/* Social Sidebar */}
                <motion.div
                    className={styles.sidebar}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                >
                    <span>Follow Us</span>
                    <div className={styles.line} />
                    <a href="https://instagram.com" target="_blank" rel="noreferrer">IG</a>
                    <a href="https://facebook.com" target="_blank" rel="noreferrer">FB</a>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className={styles.scrollIndicator}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 1, repeat: Infinity, repeatType: "reverse" }}
            >
                <span>Scroll</span>
                <FaArrowDown />
            </motion.div>
        </section>
    );
};

export default Hero;
