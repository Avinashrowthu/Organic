import { motion } from 'framer-motion';

export const Mandala = ({ className, ...props }) => (
    <motion.svg
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...props}
    >
        <circle cx="250" cy="250" r="200" stroke="currentColor" strokeWidth="2" strokeDasharray="10 10" opacity="0.1" />
        <circle cx="250" cy="250" r="150" stroke="currentColor" strokeWidth="2" opacity="0.15" />
        <path d="M250 50 C300 150 450 200 250 450 C50 200 200 150 250 50Z" stroke="currentColor" strokeWidth="2" opacity="0.1" />
        <path d="M250 450 C200 350 50 300 250 50 C450 300 300 350 250 450Z" stroke="currentColor" strokeWidth="2" opacity="0.1" />
        <path d="M50 250 C150 300 200 450 450 250 C200 50 150 200 50 250Z" stroke="currentColor" strokeWidth="2" opacity="0.1" />
        <circle cx="250" cy="250" r="50" stroke="currentColor" strokeWidth="2" opacity="0.2" />
    </motion.svg>
);

export const FloatingPetal = ({ className, delay = 0, style }) => (
    <motion.svg
        viewBox="0 0 100 100"
        fill="currentColor"
        className={className}
        style={style}
        initial={{ y: 0, rotate: 0, opacity: 0 }}
        animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
            duration: 5,
            delay: delay,
            repeat: Infinity,
            ease: "easeInOut"
        }}
    >
        <path d="M50 0 C50 0 20 50 50 100 C80 50 50 0 50 0 Z" />
    </motion.svg>
);

export const HennaCurve = ({ className }) => (
    <motion.svg
        viewBox="0 0 400 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        className={className}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.2 }}
        transition={{ duration: 2, ease: "easeOut" }}
    >
        <path d="M0 200 C100 100 300 50 400 150" />
    </motion.svg>
);
