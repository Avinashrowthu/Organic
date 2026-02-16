import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader';
import SEO from '../components/SEO';
import styles from './Testimonials.module.css';

const testimonials = [
    {
        id: 1,
        name: "Priya S.",
        role: "Bride",
        text: "Indu's work is simply magical. She was patient, professional, and the stain turned out super dark! Highly recommend Organic Strokes for any bride.",
        rating: 5
    },
    {
        id: 2,
        name: "Anjali K.",
        role: "Student",
        text: "I joined the 30-day workshop as a complete beginner. The way Indu teaches is so clear and encouraging. I gained confidence within weeks!",
        rating: 5
    },
    {
        id: 3,
        name: "Deepa M.",
        role: "Client",
        text: "Booked for my baby shower. The designs were unique and elegant. Everyone loved it!",
        rating: 5
    }
];

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section className={styles.testimonialSection}>
            <SEO title="Testimonials" description="Read reviews from our happy brides, students, and clients. Organic Strokes is trusted for quality henna art and training." />
            <div className={styles.container}>
                <SectionHeader title="Client Love" subtitle="What People Say" />

                <div className={styles.carouselContainer}>
                    <button className={styles.navBtn} onClick={prevTestimonial}>
                        <FaChevronLeft />
                    </button>

                    <div className={styles.cardWrapper}>
                        <AnimatePresence mode='wait'>
                            <motion.div
                                key={currentIndex}
                                className={styles.card}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.5 }}
                            >
                                <FaQuoteLeft className={styles.quoteIcon} />
                                <p className={styles.text}>{testimonials[currentIndex].text}</p>
                                <div className={styles.stars}>
                                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                        <FaStar key={i} />
                                    ))}
                                </div>
                                <div className={styles.author}>
                                    <h4>{testimonials[currentIndex].name}</h4>
                                    <span>{testimonials[currentIndex].role}</span>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <button className={styles.navBtn} onClick={nextTestimonial}>
                        <FaChevronRight />
                    </button>
                </div>

                <div className={styles.dots}>
                    {testimonials.map((_, index) => (
                        <span
                            key={index}
                            className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ''}`}
                            onClick={() => setCurrentIndex(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
