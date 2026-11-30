
import "./AboutSection.css";
import { motion } from "framer-motion";
import {
    FaPaintBrush,
    FaAward,
    FaHeart,
    FaArrowRight
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const achievements = [
    {
        icon: FaPaintBrush,
        number: "200+",
        label: "Artworks Created",
        detail: "Every stroke tells a story"
    },
    {
        icon: FaHeart,
        number: "150+",
        label: "Happy Clients",
        detail: "Memories turned into art"
    },
    {
        icon: FaAward,
        number: "5★",
        label: "Client Ratings",
        detail: "Creativity loved by clients"
    }
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.18
        }
    }
};

const revealVariants = {
    hidden: {
        opacity: 0,
        y: 35
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1]
        }
    }
};

function AboutSection() {
    const navigate = useNavigate();

    return (
        <section className="about-section">

            <div className="about-decoration about-decoration-one" />
            <div className="about-decoration about-decoration-two" />

            <div className="about-inner">

                {/* ARTIST INTRODUCTION */}

                <motion.div
                    className="about-left"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                >
                    <motion.div
                        className="about-eyebrow"
                        variants={revealVariants}
                    >
                        <span />
                        THE ARTIST BEHIND THE CANVAS
                    </motion.div>

                    <motion.p
                        className="about-small-heading"
                        variants={revealVariants}
                    >
                        A LITTLE ABOUT MY WORLD
                    </motion.p>

                    <motion.h2 variants={revealVariants}>
                        Bringing Photos
                        <br />
                        To Life Through
                        <span> Art & Emotion.</span>
                    </motion.h2>

                    <motion.p
                        className="about-description"
                        variants={revealVariants}
                    >
                        I create realistic portraits, anime sketches,
                        digital paintings, and custom artworks with
                        creativity and passion. Every artwork is crafted
                        carefully to turn memories into timeless art.
                    </motion.p>

                    <motion.div
                        className="about-quote"
                        variants={revealVariants}
                    >
                        "Art is not just what I create.
                        It's the emotion I leave behind."
                    </motion.div>

                    <motion.button
                        className="about-know-more"
                        type="button"
                        onClick={() => {
                            const story = document.getElementById("artist-story");

                            if (story) {
                                story.scrollIntoView({ behavior: "smooth" });
                            } else {
                                navigate("/about#artist-story");
                            }
                        }}
                        variants={revealVariants}
                        whileHover={{ y: -5, scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        Discover My Story
                        <FaArrowRight />
                    </motion.button>

                    <motion.div
                        className="about-signature"
                        variants={revealVariants}
                    >
                        <span className="signature-line" />
                        MADE WITH CREATIVITY & EMOTION
                    </motion.div>
                </motion.div>

                {/* ARTIST ACHIEVEMENTS */}

                <motion.div
                    className="about-right"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <motion.div
                        className="about-stat-heading"
                        variants={revealVariants}
                    >
                        <span>THE JOURNEY SO FAR</span>
                        <h3>
                            Little moments.
                            <br />
                            <em>Beautiful milestones.</em>
                        </h3>
                    </motion.div>

                    <div className="about-stats-grid">
                        {achievements.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.div
                                    className={`about-card about-card-${index + 1}`}
                                    key={item.label}
                                    variants={revealVariants}
                                    whileHover={{
                                        y: -9,
                                        transition: { duration: 0.3 }
                                    }}
                                >
                                    <div className="about-card-top">
                                        <span className="about-card-index">
                                            0{index + 1}
                                        </span>

                                        <Icon className="about-card-icon" />
                                    </div>

                                    <h3>{item.number}</h3>

                                    <p className="about-card-label">
                                        {item.label}
                                    </p>

                                    <span className="about-card-detail">
                                        {item.detail}
                                    </span>

                                    <div className="about-card-line" />
                                </motion.div>
                            );
                        })}
                    </div>

                    <motion.div
                        className="about-bottom-note"
                        variants={revealVariants}
                    >
                        <span className="about-note-dot" />
                        EVERY MASTERPIECE BEGINS WITH A SINGLE STROKE
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
}

export default AboutSection;
