import { motion } from 'framer-motion';
import { FaCheckCircle, FaCalendarAlt, FaMapMarkerAlt, FaMoneyBillWave } from 'react-icons/fa';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import styles from './Workshops.module.css';

import { WORKSHOP_IMAGE } from '../constants/images';

const workshopImage = WORKSHOP_IMAGE;

const Workshops = () => {
    const learningPath = [
        { title: "Basics", desc: "Cone holding, pressure control, lines & shapes" },
        { title: "Elements", desc: "Flowers, paisleys, vines & shading techniques" },
        { title: "Composition", desc: "Connecting elements, layout planning, grid work" },
        { title: "Bridal", desc: "Intricate filling, figures, reverse negative space" },
    ];

    return (
        <section className={styles.workshopSection} id="services">
            <div className={styles.container}>
                {/* Asymmetrical Layout */}
                <div className={styles.contentWrapper}>

                    {/* Left: Content & Curriculum */}
                    <div className={styles.textContent}>
                        <motion.span
                            className={styles.eyebrow}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            THE ACADEMY
                        </motion.span>

                        <motion.h2
                            className={styles.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            Professional <br /><span className={styles.highlight}>Henna Course</span>
                        </motion.h2>

                        <motion.p
                            className={styles.description}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                        >
                            Transform your creative passion into a professional career.
                            Our intensive 30-day program covers everything from the chemistry of henna
                            to executing bridal masterpieces with precision and speed.
                        </motion.p>

                        {/* Interactive Stats Row */}
                        <div className={styles.statsRow}>
                            <motion.div className={styles.statCard} whileHover={{ y: -5 }}>
                                <span className={styles.statLabel}>Duration</span>
                                <span className={styles.statValue}>30 Days</span>
                                <span className={styles.statSub}>Mon-Fri sessions</span>
                            </motion.div>
                            <motion.div className={styles.statCard} whileHover={{ y: -5 }}>
                                <span className={styles.statLabel}>Format</span>
                                <span className={styles.statValue}>Hybrid</span>
                                <span className={styles.statSub}>Online & Offline</span>
                            </motion.div>
                            <motion.div className={styles.statCard} whileHover={{ y: -5 }}>
                                <span className={styles.statLabel}>Investment</span>
                                <span className={styles.statValue}>₹15k</span>
                                <span className={styles.statSub}>All Inclusive</span>
                            </motion.div>
                        </div>

                        {/* Curriculum Timeline */}
                        <div className={styles.curriculum}>
                            <h4 className={styles.curriculumTitle}>Curriculum Overview</h4>
                            <div className={styles.timeline}>
                                {learningPath.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        className={styles.timelineItem}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.5 + (index * 0.1) }}
                                    >
                                        <div className={styles.timelineMarker}>
                                            <span>{index + 1}</span>
                                        </div>
                                        <div className={styles.timelineContent}>
                                            <h5>{item.title}</h5>
                                            <p>{item.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <motion.div
                            className={styles.actionArea}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.8 }}
                        >
                            <a href="#contact">
                                <Button variant="primary">Secure Your Spot</Button>
                            </a>
                            <span className={styles.limitedSeats}>*Limited seats per batch for personal attention</span>
                        </motion.div>
                    </div>

                    {/* Right: Visuals */}
                    <motion.div
                        className={styles.visualSide}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className={styles.mainImageWrapper}>
                            <img src={workshopImage} alt="Master Henna Artist" className={styles.mainImage} />

                            {/* Floating "Certified" Badge */}
                            <motion.div
                                className={styles.certifiedBadge}
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <span className={styles.badgeIcon}>🎓</span>
                                <div>
                                    <strong>Certified</strong>
                                    <span>Completion</span>
                                </div>
                            </motion.div>

                            {/* Kit Included Tag */}
                            <motion.div
                                className={styles.kitBadge}
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            >
                                <span className={styles.badgeIcon}>✨</span>
                                <div>
                                    <strong>Pro Kit</strong>
                                    <span>Included</span>
                                </div>
                            </motion.div>
                        </div>

                        {/* Decorative Background Element */}
                        <div className={styles.decoCircle} />
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Workshops;
