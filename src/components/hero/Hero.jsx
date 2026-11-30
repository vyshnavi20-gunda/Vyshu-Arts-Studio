
import "./Hero.css";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import featuredArt from "../../assets/drawings/art5.jpeg";
import sketchArt from "../../assets/drawings/art4.jpeg";
import devotionalArt from "../../assets/drawings/art6.jpeg";

function Hero() {
    const navigate = useNavigate();

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.18
            }
        }
    };

    const textVariants = {
        hidden: {
            opacity: 0,
            y: 35
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    };

    return (
        <section className="hero">

            {/* Background atmosphere */}
            <div className="hero-background-glow" />
            <div className="hero-grid-pattern" />

            <div className="hero-inner">

                {/* LEFT: HERO CONTENT */}
                <motion.div
                    className="hero-content"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >

                    <motion.div
                        className="hero-eyebrow"
                        variants={textVariants}
                    >
                        <span className="eyebrow-line" />
                        THE ART OF MAKING MEMORIES
                    </motion.div>

                    <motion.h1 variants={textVariants}>
                        Turning Memories
                        <br />
                        Into <span className="hero-highlight">Art.</span>
                    </motion.h1>

                    <motion.p
                        className="hero-description"
                        variants={textVariants}
                    >
                        Every stroke tells a story. Every artwork preserves
                        an emotion. Discover handcrafted sketches,
                        portraits and digital creations made with love.
                    </motion.p>

                    <motion.div
                        className="hero-buttons"
                        variants={textVariants}
                    >
                        <button
                            className="explore-btn"
                            type="button"
                            onClick={() => navigate("/gallery")}
                        >
                            Explore Artwork
                            <span>↗</span>
                        </button>

                        <button
                            className="order-btn"
                            type="button"
                            onClick={() => navigate("/request")}
                        >
                            Create Your Story
                        </button>
                    </motion.div>

                    <motion.div
                        className="hero-bottom-note"
                        variants={textVariants}
                    >
                        <span className="hero-note-dot" />
                        MADE WITH CREATIVITY & EMOTION
                    </motion.div>

                </motion.div>


                {/* RIGHT: ARTWORK COMPOSITION */}
                <motion.div
                    className="hero-artwork"
                    initial={{ opacity: 0, scale: 0.88, x: 45 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{
                        duration: 1.3,
                        delay: 0.3,
                        ease: [0.22, 1, 0.36, 1]
                    }}
                >

                    <div className="hero-art-glow" />

                    {/* Main artwork */}
                    <motion.div
                        className="hero-main-art"
                        animate={{
                            y: [0, -12, 0],
                            rotate: [0, 0.5, 0]
                        }}
                        transition={{
                            duration: 7,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        <img
                            src={featuredArt}
                            alt="Featured colourful artwork by Vyshu"
                        />

                        <div className="art-image-overlay" />

                        <div className="artwork-caption">
                            <span>01 / FEATURED ARTWORK</span>
                            <strong>Expressions in Colour</strong>
                        </div>
                    </motion.div>

                    {/* Floating pencil sketch */}
                    <motion.div
                        className="floating-art floating-art-one"
                        animate={{
                            y: [0, -15, 0],
                            rotate: [-5, -3, -5]
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        <img
                            src={sketchArt}
                            alt="Pencil portrait artwork"
                        />
                        <span>THE ART OF DETAIL</span>
                    </motion.div>

                    {/* Floating devotional artwork */}
                    <motion.div
                        className="floating-art floating-art-two"
                        animate={{
                            y: [0, 13, 0],
                            rotate: [4, 6, 4]
                        }}
                        transition={{
                            duration: 7,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        <img
                            src={devotionalArt}
                            alt="Devotional painting"
                        />
                    </motion.div>

                    {/* Decorative circles */}
                    <div className="art-orbit orbit-one" />
                    <div className="art-orbit orbit-two" />

                    <div className="hero-art-index">
                        <span>V</span>
                        <div />
                        <span>ART STUDIO</span>
                    </div>

                </motion.div>

            </div>

            {/* Scroll indicator */}
            <motion.div
                className="hero-scroll-indicator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
            >
                <span>SCROLL TO EXPLORE</span>
                <motion.div
                    animate={{ y: [0, 9, 0] }}
                    transition={{
                        duration: 1.6,
                        repeat: Infinity
                    }}
                >
                    ↓
                </motion.div>
            </motion.div>

        </section>
    );
}

export default Hero;
