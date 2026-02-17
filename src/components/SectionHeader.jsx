import { motion } from 'framer-motion';
import styles from './SectionHeader.module.css';

const SectionHeader = ({ title, subtitle, align = 'center' }) => {
    return (
        <div className={`${styles.headerContainer} ${styles[align]}`}>
            {subtitle && (
                <motion.p
                    className={styles.subtitle}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    {subtitle}
                </motion.p>
            )}
            <motion.h2
                className={styles.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                {title}
            </motion.h2>
            <motion.div
                className={styles.underline}
                initial={{ width: 0 }}
                whileInView={{ width: '40px' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
            />
        </div>
    );
};

export default SectionHeader;
