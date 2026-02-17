import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import styles from './Artist.module.css';

import { ARTIST_IMAGE } from '../constants/images';

const artistImage = ARTIST_IMAGE;

const Artist = () => {
    return (
        <section className={styles.artistSection} id="artist">
            <div className={styles.container}>
                {/* Text Content - Spans 5 columns */}
                <motion.div
                    className={styles.textCol}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className={styles.eyebrow}>THE ARTIST</span>
                    <h2 className={styles.name}>Indu Rao</h2>
                    <p className={styles.role}>Founder & Lead Artist</p>

                    <div className={styles.bio}>
                        <p className={styles.leadText}>
                            "Mehndi is not just patterns on skin; it's a transient prayer for joy."
                        </p>
                        <p>
                            With over 5 years of dedicated practice, Indu Rao has transformed a childhood passion into a thriving artistic career.
                            Her unique style blends the precision of Indian motifs with the flow of Arabic geometry.
                        </p>
                    </div>

                    <div className={styles.stats}>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>500+</span>
                            <span className={styles.statLabel}>Brides</span>
                        </div>
                        <div className={styles.verticalLine}></div>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>50+</span>
                            <span className={styles.statLabel}>Students</span>
                        </div>
                        <div className={styles.verticalLine}></div>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>5+</span>
                            <span className={styles.statLabel}>Years</span>
                        </div>
                    </div>
                </motion.div>

                {/* Image Content - Spans 6 columns, offset by 1 */}
                <motion.div
                    className={styles.imageCol}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className={styles.imageWrapper}>
                        <div className={styles.imageInner} style={{ backgroundImage: `url(${artistImage})` }}>
                            {!artistImage && <span>Artist Image</span>}
                        </div>
                        {/* Decorative Frame Element */}
                        <div className={styles.frameEffect} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Artist;
