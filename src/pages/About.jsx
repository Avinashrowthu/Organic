import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import styles from './About.module.css';

import { ABOUT_IMAGE } from '../constants/images';

const aboutImage = ABOUT_IMAGE;

const About = () => {
    return (
        <section className={styles.aboutSection} id="about">
            <div className={styles.container}>
                {/* Image Section - Spans 5 columns */}
                <motion.div
                    className={styles.imageWrapper}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className={styles.imageInner} style={{ backgroundImage: `url(${aboutImage})` }}>
                        {!aboutImage && <span>About Image</span>}
                    </div>
                    {/* Floating Quote Stamp */}
                    <div className={styles.stamp}>
                        <span>EST. 2024</span>
                    </div>
                </motion.div>

                {/* Content Section - Spans 6 columns with 1 col gap */}
                <motion.div
                    className={styles.contentWrapper}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <span className={styles.eyebrow}>OUR STORY</span>
                    <h2 className={styles.title}>Preserving Tradition, <br />
                        <span className={styles.italic}>Elevating Beauty.</span></h2>

                    <div className={styles.divider} />

                    <p className={styles.textLead}>
                        Organic Strokes is more than just a henna studio; it is a sanctuary where ancient art meets modern elegance.
                    </p>

                    <p className={styles.text}>
                        We believe that henna is an expression of joy, a celebration of new beginnings, and a timeless art form that deserves to be treated with reverence. Located in Ambattur, Chennai, we specialize in intricate bridal designs and authentic Arabic patterns that tell a unique story for every bride.
                    </p>

                    <div className={styles.signature}>
                        <span>Organic Strokes Team</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
