import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader';
import styles from './Gallery.module.css';

// High-quality Unsplash images for a premium gallery
import { GALLERY_IMAGES } from '../constants/images';

const galleryImages = GALLERY_IMAGES;

const categories = ['All', 'Bridal', 'Arabic', 'Traditional', 'Hand & Leg', 'Student Work'];

const Gallery = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedImage, setSelectedImage] = useState(null);

    const filteredImages = selectedCategory === 'All'
        ? galleryImages
        : galleryImages.filter(img => img.category === selectedCategory);

    return (
        <section className={styles.gallerySection} id="gallery">
            <div className={styles.container}>
                {/* Header Grid Item */}
                <div className={styles.headerWrapper}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className={styles.headerContent}
                    >
                        <span className={styles.eyebrow}>PORTFOLIO</span>
                        <h2 className={styles.title}>Curated Gallery</h2>
                    </motion.div>
                </div>

                {/* Filter - Spans all but centered */}
                <div className={styles.filterWrapper}>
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

                {/* Grid - Spans all */}
                <motion.div layout className={styles.galleryGrid}>
                    <AnimatePresence>
                        {filteredImages.map(image => (
                            <motion.div
                                key={image.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.5 }}
                                className={styles.gridItem}
                                onClick={() => setSelectedImage(image)}
                            >
                                <img src={image.src} alt={image.category} loading="lazy" />
                                <div className={styles.overlay}>
                                    <span className={styles.zoomIcon}>+</span>
                                    <span className={styles.catLabel}>{image.category}</span>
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
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                onClick={(e) => e.stopPropagation()}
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
