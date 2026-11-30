
import "./ArtworkCard.css";
import { FaDownload } from "react-icons/fa";
import { motion } from "framer-motion";
import LikeButton from "./LikeButton";

function ArtworkCard({ artwork, onOpen }) {
    return (
        <motion.div
            className="art-card"
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
        >
            <button
                type="button"
                className="art-preview-trigger"
                onClick={onOpen}
                aria-label={`View ${artwork.title} in full size`}
            >
                <img
                    src={artwork.image}
                    alt={artwork.title}
                    loading="lazy"
                />

                <span className="art-view-overlay">
                    View Artwork
                </span>
            </button>

            <div className="art-content">
                <h3>{artwork.title}</h3>

                <div className="art-actions">
                    <LikeButton
                        initialLikes={artwork.likes || 0}
                        artworkTitle={artwork.title}
                    />

                    <a
                        className="download-btn"
                        href={artwork.image}
                        download
                        aria-label={`Download ${artwork.title}`}
                    >
                        <FaDownload />
                    </a>
                </div>
            </div>
        </motion.div>
    );
}

export default ArtworkCard;
