import { motion } from 'framer-motion';
import { FaPhoneAlt, FaInstagram, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import SEO from '../components/SEO';
import styles from './Contact.module.css';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        alert('Thank you for your enquiry! We will get back to you soon.');
    };

    return (
        <section className={styles.contactSection}>
            <SEO title="Contact Us" description="Contact Organic Strokes for henna bookings in Ambattur, Chennai. Enquire about bridal mehndi packages and workshops." />
            <div className={styles.container}>
                <SectionHeader title="Get in Touch" subtitle="Book Your Appointment" />

                <div className={styles.contentGrid}>
                    {/* Contact Info */}
                    <motion.div
                        className={styles.infoCol}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3>Contact Information</h3>
                        <p>Have a question or want to book a session? Reach out to us directly.</p>

                        <div className={styles.contactDetails}>
                            <div className={styles.item}>
                                <div className={styles.iconBox}><FaMapMarkerAlt /></div>
                                <div>
                                    <h4>Location</h4>
                                    <p>Ambattur, Chennai, Tamil Nadu</p>
                                </div>
                            </div>
                            <div className={styles.item}>
                                <div className={styles.iconBox}><FaPhoneAlt /></div>
                                <div>
                                    <h4>Phone</h4>
                                    <p>+91 7200643963</p>
                                </div>
                            </div>
                            <div className={styles.item}>
                                <div className={styles.iconBox}><FaInstagram /></div>
                                <div>
                                    <h4>Instagram</h4>
                                    <a href="https://instagram.com/organicstrokes_ih" target="_blank" rel="noopener noreferrer">@organicstrokes_ih</a>
                                </div>
                            </div>
                        </div>

                        <div className={styles.socialLinks}>
                            {/* WhatsApp Floating Button integration could go here or globally */}
                            <a href="https://wa.me/917200643963" target="_blank" rel="noopener noreferrer" className={styles.whatsappBtn}>
                                <FaWhatsapp /> Chat on WhatsApp
                            </a>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        className={styles.formCol}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <form className={styles.form} onSubmit={handleSubmit}>
                            <div className={styles.formGroup}>
                                <label htmlFor="name">Name</label>
                                <input type="text" id="name" placeholder="Your Name" required />
                            </div>
                            <div className={styles.formGroup}>
                                <label htmlFor="phone">Phone Number</label>
                                <input type="tel" id="phone" placeholder="Your Phone Number" required />
                            </div>
                            <div className={styles.formGroup}>
                                <label htmlFor="city">City</label>
                                <input type="text" id="city" placeholder="Your City" />
                            </div>
                            <div className={styles.formGroup}>
                                <label htmlFor="message">Message</label>
                                <textarea id="message" rows="5" placeholder="Tell us about your requirement..."></textarea>
                            </div>
                            <Button type="submit" variant="primary">Send Enquiry</Button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
