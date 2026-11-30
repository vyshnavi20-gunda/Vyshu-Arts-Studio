
import { useEffect } from "react";
import {
    FaTimes,
    FaDownload,
    FaChevronLeft,
    FaChevronRight
} from "react-icons/fa";

import "./ArtworkModal.css";
import LikeButton from "./LikeButton";

function ArtworkModal({ artwork, onClose, onPrevious, onNext }) {
    useEffect(() => {
        if (!artwork) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") onClose();
            if (event.key === "ArrowLeft") onPrevious();
            if (event.key === "ArrowRight") onNext();
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [artwork, onClose, onPrevious, onNext]);

    if (!artwork) return null;

    return (
        <div className="art-modal-overlay" onClick={onClose}>
            <div
                className="art-modal-content"
                onClick={(event) => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={artwork.title}
            >
                <button
                    className="art-modal-close"
                    onClick={onClose}
                    aria-label="Close preview"
                >
                    <FaTimes />
                </button>

                <button
                    className="art-modal-nav art-modal-prev"
                    onClick={onPrevious}
                    aria-label="Previous artwork"
                >
                    <FaChevronLeft />
                </button>

                <div className="art-modal-image">
                    <img
                        src={artwork.image}
                        alt={artwork.title}
                    />
                </div>

                <button
                    className="art-modal-nav art-modal-next"
                    onClick={onNext}
                    aria-label="Next artwork"
                >
                    <FaChevronRight />
                </button>

                <div className="art-modal-details">
                    <span className="art-modal-label">
                        VYSHU ARTS STUDIO
                    </span>

                    <h2>{artwork.title}</h2>

                    <p>
                        A little piece of creativity, imagination and emotion.
                    </p>

                    <div className="art-modal-actions">
                        <LikeButton
                            initialLikes={artwork.likes || 0}
                            artworkTitle={artwork.title}
                        />

                        <a
                            className="download-btn"
                            href={artwork.image}
                            download
                        >
                            <FaDownload />
                            Download Artwork
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ArtworkModal;
