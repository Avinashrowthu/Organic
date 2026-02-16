import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader';
import SEO from '../components/SEO';
import styles from './Gallery.module.css';

// Placeholder data - in a real app, this would come from an API or file
const galleryImages = [
    { id: 1, category: 'Bridal', src: 'https://via.placeholder.com/400x600?text=Bridal+1' },
    { id: 2, category: 'Arabic', src: 'https://via.placeholder.com/400x500?text=Arabic+1' },
    { id: 3, category: 'Traditional', src: 'https://via.placeholder.com/400x400?text=Traditional+1' },
    { id: 4, category: 'Student Work', src: 'https://via.placeholder.com/400x550?text=Student+1' },
    { id: 5, category: 'Bridal', src: 'https://via.placeholder.com/400x650?text=Bridal+2' },
    { id: 6, category: 'Hand & Leg', src: 'https://via.placeholder.com/400x450?text=Hand+Leg+1' },
    { id: 7, category: 'Arabic', src: 'https://via.placeholder.com/400x500?text=Arabic+2' },
    { id: 8, category: 'Student Work', src: 'https://via.placeholder.com/400x600?text=Student+2' },
];

const categories = ['All', 'Bridal', 'Arabic', 'Traditional', 'Hand & Leg', 'Student Work'];

const Gallery = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedImage, setSelectedImage] = useState(null);

    const filteredImages = selectedCategory === 'All'
        ? galleryImages
        : galleryImages.filter(img => img.category === selectedCategory);

    return (
        <section className={styles.gallerySection}>
            <SEO title="Gallery" description="Explore our portfolio of bridal mehndi, arabic designs, and student works. A showcase of precision and elegance." />
            <div className={styles.container}>
                <SectionHeader title="Our Gallery" subtitle="A Glimpse of Our Art" />

                {/* Filter Buttons */}
                <div className={styles.filterContainer}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`${styles.filterBtn} ${selectedCategory === cat ? styles.active : ''}`}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Masonry Grid */}
                <motion.div layout className={styles.galleryGrid}>
                    <AnimatePresence>
                        {filteredImages.map(image => (
                            <motion.div
                                key={image.id}
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.5 }}
                                className={styles.gridItem}
                                onClick={() => setSelectedImage(image)}
                            >
                                <img src={image.src} alt={image.category} loading="lazy" />
                                <div className={styles.overlay}>
                                    <span>{image.category}</span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Lightbox Modal */}
                <AnimatePresence>
                    {selectedImage && (
                        <motion.div
                            className={styles.modal}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedImage(null)}
                        >
                            <motion.div
                                className={styles.modalContent}
                                initial={{ y: -50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                onClick={(e) => e.stopPropagation()} // Prevent close on content click
                            >
                                <button className={styles.closeBtn} onClick={() => setSelectedImage(null)}>
                                    <FaTimes />
                                </button>
                                <img src={selectedImage.src} alt={selectedImage.category} />
                                <p className={styles.modalCaption}>{selectedImage.category}</p>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Gallery;
