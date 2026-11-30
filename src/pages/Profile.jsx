
import { useState } from "react";
import { Link } from "react-router-dom";
import { updateProfile } from "firebase/auth";
import { useAuth } from "../context/AuthContext";
import "./Profile.css";

function Profile() {
    const { user, logout } = useAuth();

    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(user?.displayName || "");
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const providers = user?.providerData?.map((provider) =>
        provider.providerId === "google.com"
            ? "Google"
            : provider.providerId === "password"
                ? "Email & Password"
                : provider.providerId
    );

    const loginMethods = [...new Set(providers || [])];

    const handleSave = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        const updatedName = name.trim();

        if (!updatedName) {
            setError("Please enter your name.");
            return;
        }

        try {
            setSaving(true);

            await updateProfile(user, {
                displayName: updatedName
            });

            await user.reload();

            setName(user.displayName || updatedName);
            setIsEditing(false);
            setMessage("Your profile name has been updated successfully.");
        } catch (err) {
            console.error("Profile update failed:", err);
            setError("Unable to update your profile. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    const handleLogout = async () => {
        await logout();
        window.location.href = "/login";
    };

    if (!user) {
        return (
            <main className="profile-page">
                <section className="profile-card">
                    <h2>Please log in to view your profile.</h2>
                    <Link to="/login">Go to Login</Link>
                </section>
            </main>
        );
    }

    return (
        <main className="profile-page">
            <section className="profile-card">
                <p className="profile-eyebrow">YOUR CREATIVE SPACE</p>

                <div className="profile-avatar">
                    {user.photoURL ? (
                        <img src={user.photoURL} alt="Profile" />
                    ) : (
                        <span>
                            {(user.displayName || "V").charAt(0).toUpperCase()}
                        </span>
                    )}
                </div>

                <h1>{user.displayName || "Artist"}</h1>

                <p className="profile-subtitle">
                    Welcome to your personal space at Vyshu Arts Studio.
                </p>

                <div className="profile-divider" />

                {message && (
                    <p className="profile-success">{message}</p>
                )}

                {error && (
                    <p className="profile-error">{error}</p>
                )}

                {isEditing ? (
                    <form className="profile-edit-form" onSubmit={handleSave}>
                        <label htmlFor="profile-name">Full Name</label>

                        <input
                            id="profile-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your full name"
                            required
                            maxLength={60}
                        />

                        <div className="profile-actions">
                            <button
                                type="submit"
                                className="profile-password-btn"
                                disabled={saving}
                            >
                                {saving ? "Saving..." : "Save Changes"}
                            </button>

                            <button
                                type="button"
                                className="profile-logout-btn"
                                onClick={() => {
                                    setName(user.displayName || "");
                                    setIsEditing(false);
                                    setError("");
                                }}
                                disabled={saving}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                ) : (
                    <>
                        <div className="profile-details">
                            <div className="profile-detail">
                                <span>Full Name</span>
                                <strong>{user.displayName || "Not provided"}</strong>
                            </div>

                            <div className="profile-detail">
                                <span>Email Address</span>
                                <strong>{user.email || "Not available"}</strong>
                            </div>

                            <div className="profile-detail">
                                <span>Login Method</span>
                                <strong>
                                    {loginMethods.join(" + ") || "Not available"}
                                </strong>
                            </div>

                            <div className="profile-detail">
                                <span>Email Verification</span>
                                <strong className={user.emailVerified ? "verified" : "unverified"}>
                                    {user.emailVerified ? "Verified" : "Not verified"}
                                </strong>
                            </div>

                            <div className="profile-detail">
                                <span>Member Since</span>
                                <strong>
                                    {user.metadata?.creationTime
                                        ? new Date(user.metadata.creationTime).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric"
                                        })
                                        : "Not available"}
                                </strong>
                            </div>
                        </div>

                        <div className="profile-actions">
                            <button
                                type="button"
                                className="profile-password-btn"
                                onClick={() => {
                                    setName(user.displayName || "");
                                    setMessage("");
                                    setError("");
                                    setIsEditing(true);
                                }}
                            >
                                Edit Profile
                            </button>

                            <Link to="/set-password" className="profile-password-btn">
                                Set / Add Password
                            </Link>

                            <button
                                type="button"
                                className="profile-logout-btn"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </div>
                    </>
                )}

                <Link to="/" className="profile-home-link">
                    Back to Home
                </Link>
            </section>
        </main>
    );
}

export default Profile;
