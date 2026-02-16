import { motion } from 'framer-motion';
import styles from './Button.module.css';

const Button = ({ children, onClick, variant = 'primary', type = 'button', className = '' }) => {
    return (
        <motion.button
            type={type}
            className={`${styles.btn} ${styles[variant]} ${className}`}
            onClick={onClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            {children}
        </motion.button>
    );
};

export default Button;
