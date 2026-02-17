import { motion } from 'framer-motion';
import { FaRing, FaBaby, FaBuilding, FaHollyBerry, FaHeart } from 'react-icons/fa';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import styles from './Events.module.css';

import { EVENTS_IMAGES } from '../constants/images';

const eventsList = [
    {
        id: 1,
        title: 'Weddings',
        image: EVENTS_IMAGES.weddings,
        desc: 'Exquisite bridal mehndi designs that tell your love story. From traditional intricate patterns to modern figures.'
    },
    {
        id: 2,
        title: 'Engagements',
        image: EVENTS_IMAGES.engagements,
        desc: 'Simple yet elegant designs for your special day of commitment.'
    },
    {
        id: 3,
        title: 'Baby Showers',
        image: EVENTS_IMAGES.babyShowers,
        desc: 'Celebrate motherhood with beautiful belly henna and hand designs.'
    },
    {
        id: 4,
        title: 'Festivals',
        image: EVENTS_IMAGES.festivals,
        desc: 'Karva Chauth, Diwali, Eid, and more. Group bookings available.'
    },
    {
        id: 5,
        title: 'Corporate Events',
        image: EVENTS_IMAGES.corporate,
        desc: 'Add a touch of tradition to your office parties and cultural events.'
    }
];

const Events = () => {
    return (
        <section className={styles.eventsSection} id="events">
            <div className={styles.container}>
                <div className={styles.headerRow}>
                    <motion.div
                        className={styles.headerContent}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.eyebrow}>CELEBRATIONS</span>
                        <h2 className={styles.title}>Henna for Every Occasion</h2>
                    </motion.div>
                </div>

                <div className={styles.gridRow}>
                    {eventsList.map((event, index) => (
                        <motion.div
                            key={event.id}
                            className={styles.cardWrapper}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className={styles.card}>
                                <div className={styles.imageBox}>
                                    <img src={event.image} alt={event.title} className={styles.eventImage} />
                                    <div className={styles.imageOverlay} />
                                </div>
                                <div className={styles.cardBody}>
                                    <div className={styles.cardNum}>0{index + 1}</div>
                                    <h3 className={styles.cardTitle}>{event.title}</h3>
                                    <p className={styles.cardDesc}>{event.desc}</p>
                                    <div className={styles.cardLine} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className={styles.ctaRow}>
                    <p className={styles.ctaText}>Planning a special occasion? Let's make it memorable.</p>
                    <a href="#contact">
                        <Button variant="primary">Enquire Now</Button>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Events;
