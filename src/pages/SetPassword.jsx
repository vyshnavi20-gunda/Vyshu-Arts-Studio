
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function SetPassword() {
    const { user, setPassword } = useAuth();
    const navigate = useNavigate();

    const [password, setPasswordValue] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const generatePassword = () => {
        const chars =
            "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*";
        const values = new Uint32Array(16);
        crypto.getRandomValues(values);

        const generated = Array.from(
            values,
            value => chars[value % chars.length]
        ).join("");

        setPasswordValue(generated);
        setConfirmPassword(generated);
        setShowPassword(true);
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (password.length < 6) {
            setError("Password must contain at least 6 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            await setPassword(password);
            navigate("/", {
                state: { passwordLinked: true }
            });
        } catch (err) {
            const messages = {
                "auth/provider-already-linked":
                    "An email and password are already linked to this account.",
                "auth/credential-already-in-use":
                    "This email already belongs to another account.",
                "auth/weak-password":
                    "Please choose a stronger password."
            };

            setError(
                messages[err.code] ||
                "Unable to set password. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <main className="auth-page">
                <section className="auth-card">
                    <h2>Please sign in with Google first.</h2>
                    <button
                        className="auth-submit"
                        onClick={() => navigate("/login")}
                    >
                        Go to Login
                    </button>
                </section>
            </main>
        );
    }

    return (
        <main className="auth-page">
            <section className="auth-card">
                <div className="auth-heading">
                    <span className="auth-eyebrow">
                        ACCOUNT SECURITY
                    </span>

                    <h1>
                        Set your <span>password.</span>
                    </h1>

                    <p>
                        Add email and password login to your existing
                        Google account.
                    </p>

                    <p>{user.email}</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <label>
                        New password

                        <div className="password-input-wrapper">
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) =>
                                    setPasswordValue(e.target.value)
                                }
                                placeholder="Enter a new password"
                                minLength={6}
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </label>

                    <button
                        type="button"
                        className="generate-password"
                        onClick={generatePassword}
                    >
                        ✨ Suggest Strong Password
                    </button>

                    <label>
                        Confirm password
                        <input
                            type={showPassword ? "text" : "password"}
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(e.target.value)
                            }
                            placeholder="Confirm your password"
                            required
                        />
                    </label>

                    {error && (
                        <p className="auth-error">{error}</p>
                    )}

                    <button
                        className="auth-submit"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Saving..." : "Set Password"}
                    </button>
                </form>
            </section>
        </main>
    );
}

export default SetPassword;
