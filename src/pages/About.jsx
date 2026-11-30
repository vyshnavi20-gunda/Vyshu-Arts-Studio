
import { useEffect } from "react";
import Navbar from "../components/navbar/Navbar";
import AboutSection from "../components/about/AboutSection";
import ArtistStory from "../components/about/ArtistStory";
import Testimonials from "../components/testimonials/Testimonials";
import Footer from "../components/footer/Footer";
import ChatBot from "../components/chatbot/ChatBot";

function About() {
    useEffect(() => {
        if (window.location.hash === "#artist-story") {
            document.getElementById("artist-story")?.scrollIntoView({
                behavior: "smooth"
            });
        }
    }, []);

    return (
        <>
            <Navbar />
            <AboutSection />
            <ArtistStory />
            <Testimonials />
            <Footer />
            <ChatBot />
        </>
    );
}

export default About;
