import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaMinus } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader';
import SEO from '../components/SEO';
import styles from './FAQ.module.css';

const faqs = [
    {
        question: "Is this workshop suitable for complete beginners?",
        answer: "Absolutely! Our 30-day course starts from the very basics—how to hold a cone—and progresses to advanced bridal figures. No prior drawing experience is needed."
    },
    {
        question: "Is a certification provided after the course?",
        answer: "Yes, upon successful completion of the course and submission of the final project, you will receive a certificate of completion from Organic Strokes."
    },
    {
        question: "Are the classes available online or offline?",
        answer: "We offer both! You can join our offline studio sessions in Ambattur, Chennai, or opt for our live online classes which are just as interactive."
    },
    {
        question: "Do you provide support for practice?",
        answer: "Yes, we provide practice sheets, design templates, and continuous feedback on your work even after the class hours to ensure you master the skills."
    }
];

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className={styles.faqSection}>
            <SEO title="FAQ" description="Frequently asked questions about Organic Strokes henna services and workshops. Learn about our certification, booking process, and more." />
            <div className={styles.container}>
                <SectionHeader title="Common Questions" subtitle="Everything You Need to Know" />

                <div className={styles.faqList}>
                    {faqs.map((faq, index) => (
                        <div key={index} className={styles.faqItem}>
                            <button
                                className={`${styles.questionBtn} ${activeIndex === index ? styles.active : ''}`}
                                onClick={() => toggleFAQ(index)}
                            >
                                <span>{faq.question}</span>
                                {activeIndex === index ? <FaMinus className={styles.icon} /> : <FaPlus className={styles.icon} />}
                            </button>
                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className={styles.answerWrapper}
                                    >
                                        <div className={styles.answer}>
                                            <p>{faq.answer}</p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
