
import { useState } from "react";
import "./GalleryGrid.css";
import { motion } from "framer-motion";
import artworks from "../../data/artworks";
import ArtworkCard from "./ArtworkCard";
import ArtworkModal from "./ArtworkModal";

function GalleryGrid() {
    const [selectedIndex, setSelectedIndex] = useState(null);

    const selectedArtwork =
        selectedIndex !== null ? artworks[selectedIndex] : null;

    const showPrevious = () => {
        setSelectedIndex((current) =>
            current === 0 ? artworks.length - 1 : current - 1
        );
    };

    const showNext = () => {
        setSelectedIndex((current) =>
            current === artworks.length - 1 ? 0 : current + 1
        );
    };

    return (
        <section className="gallery-section" id="featured-artworks">

            <div className="gallery-intro">
                <motion.span
                    className="gallery-eyebrow"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    A WORLD OF CREATIVITY
                </motion.span>

                <motion.h2
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9 }}
                >
                    A Collection of
                    <span> Emotions.</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.15 }}
                >
                    Every artwork has a story. Explore a collection of
                    colours, expressions and memories brought to life
                    through art.
                </motion.p>

                <motion.div
                    className="gallery-heading-line"
                    initial={{ width: 0 }}
                    whileInView={{ width: 65 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                />
            </div>

            <div className="gallery-grid">
                {artworks.map((artwork, index) => (
                    <motion.div
                        className="gallery-reveal"
                        key={artwork.id}
                        initial={{ opacity: 0, y: 65, scale: 0.94 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                            duration: 0.85,
                            delay: (index % 4) * 0.12,
                            ease: [0.22, 1, 0.36, 1]
                        }}
                    >
                        <ArtworkCard
                            artwork={artwork}
                            onOpen={() => setSelectedIndex(index)}
                        />
                    </motion.div>
                ))}
            </div>

            <motion.div
                className="gallery-end-note"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
            >
                <span />
                <p>ART IS THE BEAUTY OF BEING HUMAN</p>
                <span />
            </motion.div>

            <ArtworkModal
                artwork={selectedArtwork}
                onClose={() => setSelectedIndex(null)}
                onPrevious={showPrevious}
                onNext={showNext}
            />

        </section>
    );
}

export default GalleryGrid;
