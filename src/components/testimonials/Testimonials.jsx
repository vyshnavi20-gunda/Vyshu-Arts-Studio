
import "./Testimonials.css";
import { motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";

const reviews = [
    {
        id: 1,
        name: "Jaanu",
        initial: "J",
        artwork: "Portrait Artwork",
        review:
            "I absolutely loved how the portrait turned out. The detailing and effort made it feel so special.",
    },
    {
        id: 2,
        name: "Shetty",
        initial: "S",
        artwork: "Pencil Sketch",
        review:
            "The sketch was beautifully done. Every little detail made the artwork even more impressive.",
    },
    {
        id: 3,
        name: "Rahul",
        initial: "R",
        artwork: "Custom Artwork",
        review:
            "Really creative work! The final result was thoughtful, detailed and better than I imagined.",
    },
    {
        id: 4,
        name: "Sunny",
        initial: "S",
        artwork: "Anime Artwork",
        review:
            "The artwork had such a lovely style. You can genuinely see the creativity behind every stroke.",
    },
    {
        id: 5,
        name: "Venky",
        initial: "V",
        artwork: "Custom Sketch",
        review:
            "Loved the overall finish and attention to detail. It was a wonderful creative experience.",
    },
];

function Testimonials() {
    return (
        <section className="testimonials-section">
            <div className="testimonials-inner">

                <motion.div
                    className="testimonials-heading"
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                >
                    <span className="testimonial-eyebrow">
                        <span />
                        KIND WORDS & IMPRESSIONS
                        <span />
                    </span>

                    <h2>
                        Stories Behind
                        <span> Every Creation.</span>
                    </h2>

                    <p>
                        Every artwork carries a story, and every connection
                        makes the creative journey more meaningful.
                    </p>
                </motion.div>

                <div className="reviews-container">
                    {reviews.map((item, index) => (
                        <motion.article
                            className="review-card"
                            key={item.id}
                            initial={{ opacity: 0, y: 45 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.65,
                                delay: index * 0.12,
                            }}
                        >
                            <div className="review-card-top">
                                <FaQuoteLeft className="review-quote-icon" />
                            </div>

                            <p className="review-text">
                                "{item.review}"
                            </p>

                            <div className="review-divider" />

                            <div className="review-author">
                                <div className="review-avatar">
                                    {item.initial}
                                </div>

                                <div className="review-author-info">
                                    <h3>{item.name}</h3>
                                    <span>{item.artwork}</span>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

                <motion.div
                    className="testimonials-footer"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span />
                    <p>ART CREATED WITH PASSION, SHARED WITH LOVE</p>
                    <span />
                </motion.div>

            </div>
        </section>
    );
}

export default Testimonials;
