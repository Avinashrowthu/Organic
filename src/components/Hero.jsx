import { motion } from 'framer-motion';
import Button from './Button';
import styles from './Hero.module.css';
import { HERO_IMAGE } from '../constants/images';
import { FaArrowDown } from 'react-icons/fa';
import { Mandala, FloatingPetal } from './HeroDecorations';

const Hero = () => {
    return (
        <section className={styles.hero}>
            {/* Background Decorations */}
            <div className={styles.decorationsContainer}>
                <div className={styles.mandalaWrapper}>
                    <Mandala className={styles.mandalaSvg} />
                </div>

                <FloatingPetal
                    className={styles.floatingPetal1}
                    delay={0}
                    style={{ width: '40px', height: '40px', color: 'var(--gold-accent)', opacity: 0.3 }}
                />
                <FloatingPetal
                    className={styles.floatingPetal2}
                    delay={2}
                    style={{ width: '30px', height: '30px', color: 'var(--white)', opacity: 0.2 }}
                />
            </div>

            <div className={styles.container}>
                {/* Centered Content */}
                <motion.div
                    className={styles.contentCenter}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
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
                        <motion.span
                            className={styles.titleLine}
                            initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
                            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                        >
                            Organic
                        </motion.span>
                        <motion.span
                            className={styles.titleLineAccent}
                            initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
                            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
                        >
                            Strokes
                        </motion.span>
                    </h1>

                    <motion.p
                        className={styles.description}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 1 }}
                    >
                        Elevating the ancient art of Mehndi for the modern bride.
                        <br />Intricate artistry, timeless tradition, and a touch of luxury.
                    </motion.p>

                    <motion.div
                        className={styles.ctaGroup}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1, duration: 0.5, type: "spring" }}
                    >
                        <a href="#contact">
                            <Button variant="primary">Book Session</Button>
                        </a>
                        <a href="#gallery">
                            <Button variant="secondary" className={styles.galleryBtn}>View Works</Button>
                        </a>
                    </motion.div>
                </motion.div>

                {/* Social Sidebar - Keep or Adjust */}
                <motion.div
                    className={styles.sidebar}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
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
