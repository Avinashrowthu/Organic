import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from './Button';
import styles from './Hero.module.css';
const heroImage = 'https://via.placeholder.com/1920x1080/4b2e2a/efe6d8?text=Organic+Strokes+Hero';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.overlay}></div>
            <div className={styles.backgroundImage} style={{ backgroundImage: `url(${heroImage})` }}></div>

            <div className={styles.content}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h1 className={styles.title}>Organic Strokes</h1>
                    <h2 className={styles.subtitle}>The Art of Authentic Henna</h2>
                    <p className={styles.description}>
                        Bringing tradition to life through intricate mehndi art.<br />
                        Professional workshops and elegant designs.
                    </p>

                    <div className={styles.ctaGroup}>
                        <Link to="/workshops">
                            <Button variant="primary">Book Workshop</Button>
                        </Link>
                        <Link to="/gallery">
                            <Button variant="secondary" className={styles.galleryBtn}>View Gallery</Button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
