import { motion } from 'framer-motion';
import { FaCheckCircle, FaCalendarAlt, FaMapMarkerAlt, FaMoneyBillWave } from 'react-icons/fa';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import SEO from '../components/SEO';
import styles from './Workshops.module.css';

const Workshops = () => {
    const learningPoints = [
        "Cone handling & strokes mastery",
        "Bridal & Arabic intricate patterns",
        "Shading, filling & detailing techniques",
        "Client handling & business basics"
    ];

    return (
        <section className={styles.workshopSection}>
            <SEO title="Henna Workshops" description="Master the art of Henna in 30 days. Professional mehndi course for beginners to advanced learners in Chennai." />
            <div className={styles.container}>
                <SectionHeader title="Professional Workshop" subtitle="Master the Art of Henna" />

                <div className={styles.contentGrid}>
                    <motion.div
                        className={styles.infoCol}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className={styles.courseTitle}>30-Day Henna Course</h3>
                        <p className={styles.courseDesc}>
                            A structured, comprehensive program designed for beginners to become professional artists.
                            From holding the cone to executing complex bridal figures, we cover it all.
                        </p>

                        <ul className={styles.pointsList}>
                            {learningPoints.map((point, index) => (
                                <li key={index} className={styles.pointItem}>
                                    <FaCheckCircle className={styles.icon} />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        className={styles.cardCol}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h4>Course Details</h4>
                            </div>
                            <div className={styles.cardBody}>
                                <div className={styles.detailRow}>
                                    <FaCalendarAlt className={styles.cardIcon} />
                                    <div>
                                        <strong>Duration</strong>
                                        <p>30 Days (Daily Sessions)</p>
                                    </div>
                                </div>
                                <div className={styles.detailRow}>
                                    <FaMapMarkerAlt className={styles.cardIcon} />
                                    <div>
                                        <strong>Mode</strong>
                                        <p>Online / Offline (Chennai)</p>
                                    </div>
                                </div>
                                <div className={styles.detailRow}>
                                    <FaMoneyBillWave className={styles.cardIcon} />
                                    <div>
                                        <strong>Fee</strong>
                                        <p>₹3,500 (All Inclusive)</p>
                                    </div>
                                </div>

                                <Button variant="primary" className={styles.bookBtn}>Book Your Seat Now</Button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Workshops;
