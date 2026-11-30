
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import {
    FaPaintBrush,
    FaMoon,
    FaSun,
    FaBars,
    FaTimes,
    FaUserCircle
} from "react-icons/fa";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
    const { user, loading, logout } = useAuth();
    const navigate = useNavigate();

    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem("vyshu-theme") !== "light";
    });

    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        document.documentElement.classList.toggle(
            "light-theme",
            !darkMode
        );

        localStorage.setItem(
            "vyshu-theme",
            darkMode ? "dark" : "light"
        );
    }, [darkMode]);

    const toggleTheme = () => {
        setDarkMode((previous) => !previous);
    };

    const handleLogout = async () => {
        try {
            await logout();
            setMobileOpen(false);
            navigate("/login");
        } catch (error) {
            console.error("Logout failed:", error);
            alert("Unable to log out. Please try again.");
        }
    };

    const closeMobileMenu = () => {
        setMobileOpen(false);
    };

    useEffect(() => {
        if (!mobileOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const closeOnEscape = (event) => {
            if (event.key === "Escape") setMobileOpen(false);
        };

        window.addEventListener("keydown", closeOnEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", closeOnEscape);
        };
    }, [mobileOpen]);

    return (
        <nav className="navbar">
            <div className="logo">
                <FaPaintBrush className="logo-icon" />
                <h2>Vyshu Arts Studio</h2>
            </div>

            <button
                className="menu-btn"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((s) => !s)}
            >
                {mobileOpen ? <FaTimes /> : <FaBars />}
            </button>

            <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/gallery">Gallery</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
            </ul>

            <div className="nav-right">
                <button
                    className="theme-btn"
                    onClick={toggleTheme}
                    aria-label="Toggle website theme"
                    title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                >
                    {darkMode ? <FaSun /> : <FaMoon />}
                </button>

                <Link to="/request">
                    <button className="hire-btn">Hire Me</button>
                </Link>

                {!loading && (
                    user ? (
                        <>
                            <Link to="/profile" className="account-link">
                                <FaUserCircle />
                                My Account
                            </Link>

                            <button
                                className="hire-btn logout-btn"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link to="/login">
                            <button className="hire-btn">
                                Login / Sign Up
                            </button>
                        </Link>
                    )
                )}
            </div>

            {mobileOpen && (
                <div className="mobile-menu" id="mobile-navigation">
                    <ul>
                        {[
                            ["Home", "/"],
                            ["Gallery", "/gallery"],
                            ["About", "/about"],
                            ["Contact", "/contact"],
                        ].map(([label, path]) => (
                            <li key={path}>
                                <Link to={path} onClick={closeMobileMenu}>
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="mobile-actions">
                        <button
                            className="theme-btn"
                            onClick={toggleTheme}
                            aria-label="Toggle website theme"
                        >
                            {darkMode ? <FaSun /> : <FaMoon />}
                        </button>

                        <Link
                            to="/request"
                            onClick={closeMobileMenu}
                        >
                            <button className="hire-btn">Hire Me</button>
                        </Link>

                        {!loading && (
                            user ? (
                                <>
                                    <Link
                                        to="/profile"
                                        className="account-link"
                                        onClick={closeMobileMenu}
                                    >
                                        <FaUserCircle />
                                        My Account
                                    </Link>

                                    <button
                                        className="hire-btn logout-btn"
                                        onClick={handleLogout}
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <Link
                                    to="/login"
                                    onClick={closeMobileMenu}
                                >
                                    <button className="hire-btn">
                                        Login / Sign Up
                                    </button>
                                </Link>
                            )
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
