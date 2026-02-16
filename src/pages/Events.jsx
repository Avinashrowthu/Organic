import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaRing, FaBaby, FaBuilding, FaHollyBerry, FaHeart } from 'react-icons/fa';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import SEO from '../components/SEO';
import styles from './Events.module.css';

const eventsList = [
    {
        id: 1,
        title: 'Weddings',
        icon: <FaRing />,
        desc: 'Exquisite bridal mehndi designs that tell your love story. From traditional intricate patterns to modern figures.'
    },
    {
        id: 2,
        title: 'Engagements',
        icon: <FaHeart />,
        desc: 'Simple yet elegant designs for your special day of commitment.'
    },
    {
        id: 3,
        title: 'Baby Showers',
        icon: <FaBaby />,
        desc: 'Celebrate motherhood with beautiful belly henna and hand designs.'
    },
    {
        id: 4,
        title: 'Festivals',
        icon: <FaHollyBerry />,
        desc: 'Karva Chauth, Diwali, Eid, and more. Group bookings available.'
    },
    {
        id: 5,
        title: 'Corporate Events',
        icon: <FaBuilding />,
        desc: 'Add a touch of tradition to your office parties and cultural events.'
    }
];

const Events = () => {
    return (
        <section className={styles.eventsSection}>
            <SEO title="Event Services" description="Henna services for weddings, engravings, baby showers, festivals, and corporate events. Book Organic Strokes for your special occasions." />
            <div className={styles.container}>
                <SectionHeader title="Event Services" subtitle="Making Memories Beautiful" />

                <div className={styles.grid}>
                    {eventsList.map((event, index) => (
                        <motion.div
                            key={event.id}
                            className={styles.card}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                        >
                            <div className={styles.iconWrapper}>
                                {event.icon}
                            </div>
                            <h3 className={styles.cardTitle}>{event.title}</h3>
                            <p className={styles.cardDesc}>{event.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <div className={styles.ctaWrapper}>
                    <p className={styles.ctaText}>Planning a special occasion?</p>
                    <Link to="/contact">
                        <Button variant="primary">Enquire for Events</Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Events;
