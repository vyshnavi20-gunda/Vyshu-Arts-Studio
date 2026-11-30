
import { motion } from "framer-motion";
import {
    FaPaintBrush,
    FaHeart,
    FaPalette
} from "react-icons/fa";

import "./ArtistStory.css";

function ArtistStory() {
    return (
        <section className="artist-story" id="artist-story">

            <div className="story-background-circle" />

            <div className="artist-story-inner">

                {/* SECTION INTRODUCTION */}

                <motion.div
                    className="story-heading"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="story-eyebrow">
                        <FaPaintBrush />
                        THE PERSON BEHIND THE ART
                    </span>

                    <h2>
                        Hello, I'm the
                        <span> Artist.</span>
                    </h2>

                    <p>
                        A little creativity, a lot of imagination,
                        and a heart full of art.
                    </p>
                </motion.div>

                {/* ABOUT ME */}

                <div className="story-main">

                    <motion.div
                        className="story-about"
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9 }}
                    >
                        <span className="story-label">
                            A LITTLE ABOUT ME
                        </span>

                        <h3>
                            Creating with
                            <span> Heart & Soul.</span>
                        </h3>

                        <p>
                            I'm someone who finds happiness in
                            creativity and the little details that
                            make life beautiful. Drawing and painting
                            have always been special ways for me to
                            express my imagination and emotions.
                        </p>

                        <p>
                            I love exploring different art styles,
                            experimenting with colours and turning
                            simple ideas into something meaningful.
                            For me, every artwork is a small piece
                            of my imagination.
                        </p>

                        <div className="story-personal-quote">
                            <FaHeart />

                            <p>
                                I don't just draw pictures;
                                I love bringing feelings and
                                imagination onto a canvas.
                            </p>
                        </div>
                    </motion.div>

                    {/* TWO PERSONAL ART LINES */}

                    <motion.div
                        className="story-art-panel"
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.15 }}
                    >
                        <div className="story-art-icon">
                            <FaPalette />
                        </div>

                        <span className="story-label">
                            MY LOVE FOR DRAWING
                        </span>

                        <h3>
                            Where imagination
                            <span> finds its colours.</span>
                        </h3>

                        <div className="story-art-lines">
                            <p>
                                "Give me a blank page, and I'll
                                find a thousand ways to fill it
                                with imagination."
                            </p>

                            <div />

                            <p>
                                "Every pencil stroke is a little
                                piece of my heart, and every
                                painting tells a story."
                            </p>
                        </div>

                        <span className="story-art-signature">
                            MADE WITH LOVE & CREATIVITY
                        </span>
                    </motion.div>

                </div>

                {/* BOTTOM MESSAGE */}

                <motion.div
                    className="story-bottom"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                >
                    <span />
                    <p>
                        A CREATIVE SOUL WITH ENDLESS IMAGINATION
                    </p>
                    <span />
                </motion.div>

            </div>
        </section>
    );
}

export default ArtistStory;
