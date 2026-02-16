import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import SEO from '../components/SEO';
import styles from './Artist.module.css';

const artistImage = 'https://via.placeholder.com/500x700/6b7b4b/f8f5f0?text=Indu+Rao';

const Artist = () => {
    return (
        <section className={styles.artistSection}>
            <SEO title="Meet the Artist" description="Meet Indu Rao, the passionate artist behind Organic Strokes. Over 5 years of experience in bridal and intricate henna designs." />
            <div className={styles.container}>
                <motion.div
                    className={styles.imageCol}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className={styles.imageFrame}>
                        <div className={styles.imagePlaceholder} style={{ backgroundImage: `url(${artistImage})` }}>
                            {!artistImage && <span>Artist Image</span>}
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className={styles.textCol}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <SectionHeader title="Meet the Artist" subtitle="The Hand Behind the Art" align="left" />
                    <h3 className={styles.name}>Indu Rao</h3>
                    <p className={styles.role}>Founder & Lead Artist</p>

                    <div className={styles.bio}>
                        <p>
                            Indu Rao is a passionate mehndi artist and trainer with years of experience in creating breathtaking henna designs. Her journey began with a simple love for patterns and has grown into a professional studio that serves hundreds of happy strides and students.
                        </p>
                        <p>
                            Known for her refined techniques, patience, and clear teaching style, Indu has trained numerous students who have gone on to start their own successful henna businesses. Her designs are a perfect blend of traditional Indian motifs and contemporary Arabic styles.
                        </p>
                    </div>

                    <div className={styles.stats}>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>500+</span>
                            <span className={styles.statLabel}>Brides Adorned</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>50+</span>
                            <span className={styles.statLabel}>Students Trained</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>5+</span>
                            <span className={styles.statLabel}>Years Exp.</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Artist;
