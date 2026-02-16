import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import styles from './About.module.css';
import SEO from '../components/SEO';

const aboutImage = 'https://via.placeholder.com/600x800/efe6d8/4b2e2a?text=About+Organic+Strokes';

const About = () => {
    return (
        <section className={styles.aboutSection}>
            <SEO
                title="About Us"
                description="Learn about Organic Strokes and Indu Rao, a passionate mehndi artist dedicated to preserving traditional henna art with modern elegance."
            />
            <div className={styles.container}>
                <motion.div
                    className={styles.imageWrapper}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className={styles.imagePlaceholder} style={{ backgroundImage: `url(${aboutImage})` }}>
                        {/* Placeholder if image missing */}
                        {!aboutImage && <span>About Image</span>}
                    </div>
                </motion.div>

                <motion.div
                    className={styles.contentWrapper}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <SectionHeader title="About Us" subtitle="Preserving Tradition" align="left" />

                    <p className={styles.text}>
                        <strong>Organic Strokes</strong> is a premium henna art studio dedicated to preserving the ancient art of mehndi while infusing it with a modern, elegant touch.
                    </p>
                    <p className={styles.text}>
                        We believe that henna is more than just a temporary tattoo; it is an expression of joy, celebration, and beauty. Every design we create reflects precision, passion, and a deep respect for the art form.
                    </p>
                    <p className={styles.text}>
                        Located in Ambattur, Chennai, we specialize in intricate bridal designs, authentic Arabic patterns, and personalized artistic strokes that tell a story.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
