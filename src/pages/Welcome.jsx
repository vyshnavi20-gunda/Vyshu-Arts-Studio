
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./Welcome.css";

function Welcome() {
    return (
        <main className="welcome-page">
            <motion.div
                className="welcome-content"
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <span className="welcome-star">✦</span>

                <p className="welcome-eyebrow">
                    A LITTLE SPACE FOR CREATIVITY
                </p>

                <h1>
                    Welcome to <span>Vyshu Arts Studio.</span>
                </h1>

                <p className="welcome-description">
                    We're so happy you're here. Every artwork has a story,
                    every stroke carries an emotion, and now you're part
                    of our creative journey.
                </p>

                <div className="welcome-divider" />

                <p className="welcome-note">
                    Explore, discover, appreciate and let art make
                    your day a little more beautiful.
                </p>

                <Link to="/gallery" className="welcome-button">
                    Explore Artwork <span>↗</span>
                </Link>

                <Link to="/" className="welcome-home">
                    Back to Home
                </Link>
            </motion.div>

            <p className="welcome-footer">
                MADE WITH CREATIVITY & LOVE · VYSHU ARTS STUDIO
            </p>
        </main>
    );
}

export default Welcome;
