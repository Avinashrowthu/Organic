import styles from './Footer.module.css';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.brand}>
                    <h3>Organic Strokes</h3>
                    <p>by Indu Rao</p>
                </div>

                <div className={styles.links}>
                    <a href="#gallery">Henna Art</a>
                    <span className={styles.separator}>|</span>
                    <a href="#services">Workshops</a>
                    <span className={styles.separator}>|</span>
                    <a href="#events">Events</a>
                </div>

                <div className={styles.social}>
                    <a href="https://instagram.com/organicstrokes_ih" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
                    <a href="https://wa.me/917200643963" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
                </div>

                <p className={styles.copyright}>&copy; 2026 Organic Strokes. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
