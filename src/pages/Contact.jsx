import { motion } from 'framer-motion';
import { FaPhoneAlt, FaInstagram, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import styles from './Contact.module.css';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        alert('Thank you for your enquiry! We will get back to you soon.');
    };

    return (
        <section className={styles.contactSection} id="contact">
            <div className={styles.container}>
                {/* Info Column - Spans 4 */}
                <motion.div
                    className={styles.infoCol}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className={styles.eyebrow}>GET IN TOUCH</span>
                    <h2 className={styles.title}>Book Your <br />Appointment</h2>
                    <p className={styles.desc}>
                        Ready to adorn your hands with intricacy?
                        Reach out to us to schedule your bridal session or workshop enrollment.
                    </p>

                    <div className={styles.contactDetails}>
                        <div className={styles.item}>
                            <div className={styles.iconBox}><FaMapMarkerAlt /></div>
                            <div>
                                <h4>Studio</h4>
                                <p>Ambattur, Chennai, Tamil Nadu</p>
                            </div>
                        </div>
                        <div className={styles.item}>
                            <div className={styles.iconBox}><FaPhoneAlt /></div>
                            <div>
                                <h4>Call Us</h4>
                                <p>+91 7200643963</p>
                            </div>
                        </div>
                        <div className={styles.item}>
                            <div className={styles.iconBox}><FaInstagram /></div>
                            <div>
                                <h4>Follow</h4>
                                <a href="https://instagram.com/organicstrokes_ih" target="_blank" rel="noopener noreferrer">@organicstrokes_ih</a>
                            </div>
                        </div>
                    </div>

                    <a href="https://wa.me/917200643963" target="_blank" rel="noopener noreferrer" className={styles.whatsappBtn}>
                        <FaWhatsapp /> Chat on WhatsApp
                    </a>
                </motion.div>

                {/* Form Column - Spans 7 (Offset 1) form right side */}
                <motion.div
                    className={styles.formCol}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <form className={styles.form} onSubmit={handleSubmit}>
                        <div className={styles.formRow}>
                            <div className={styles.formGroup}>
                                <label htmlFor="name">Name</label>
                                <input type="text" id="name" placeholder="Full Name" required />
                            </div>
                            <div className={styles.formGroup}>
                                <label htmlFor="phone">Phone</label>
                                <input type="tel" id="phone" placeholder="+91" required />
                            </div>
                        </div>
                        <div className={styles.formGroup}>
                            <label htmlFor="service">Service Type</label>
                            <input type="text" id="service" placeholder="Bridal, Guest, Workshop..." />
                        </div>
                        <div className={styles.formGroup}>
                            <label htmlFor="message">Details</label>
                            <textarea id="message" rows="4" placeholder="Date, venue, or any specific requirements..."></textarea>
                        </div>
                        <Button type="submit" variant="primary">Send Enquiry</Button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
