
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

function generateStrongPassword() {
    const groups = [
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
        "abcdefghijklmnopqrstuvwxyz",
        "0123456789",
        "!@#$%^&*()_+-="
    ];

    const randomCharacter = (characters) => {
        const random = new Uint32Array(1);
        crypto.getRandomValues(random);
        return characters[random[0] % characters.length];
    };

    let password = groups.map(randomCharacter).join("");
    const allCharacters = groups.join("");

    while (password.length < 16) {
        password += randomCharacter(allCharacters);
    }

    return password
        .split("")
        .map((character) => ({
            character,
            sort: randomCharacter("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ")
        }))
        .sort((a, b) => a.sort.localeCompare(b.sort))
        .map((item) => item.character)
        .join("");
}

function getPasswordStrength(password) {
    if (!password) return "";

    let score = 0;

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) return "Weak";
    if (score <= 4) return "Medium";
    return "Strong";
}

function Login() {
    const navigate = useNavigate();
    const location = useLocation();

    const redirectTo = location.state?.from?.pathname || "/";
    const { signup, login, loginWithGoogle, resetPassword } = useAuth();

    const [isSignup, setIsSignup] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const passwordStrength = getPasswordStrength(password);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        try {
            if (isSignup) {
                await signup(name.trim(), email.trim(), password);
                navigate("/welcome");
            } else {
                await login(email.trim(), password);
                navigate(redirectTo, { replace: true });
            }
        } catch (err) {
            const messages = {
                "auth/email-already-in-use":
                    "This email is already registered. Please log in.",
                "auth/invalid-email":
                    "Please enter a valid email address.",
                "auth/weak-password":
                    "Your password must contain at least 6 characters.",
                "auth/invalid-credential":
                    "Incorrect email or password. Check your details or create an account if you haven't registered.",
                "auth/user-not-found":
                    "No account found. Please sign up first.",
                "auth/too-many-requests":
                    "Too many attempts. Please try again later."
            };

            setError(
                messages[err.code] || "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setError("");
        setSuccess("");
        setLoading(true);

        try {
            await loginWithGoogle();
            navigate(redirectTo, { replace: true });
        } catch (err) {
            setError(
                err.code === "auth/popup-closed-by-user"
                    ? "Sign-in was cancelled."
                    : "Google sign-in failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async () => {
        setError("");
        setSuccess("");

        if (!email.trim()) {
            setError("Please enter your email address first.");
            return;
        }

        setLoading(true);

        try {
            await resetPassword(email.trim());

            setSuccess(
                "If an account exists for this email, a password reset link has been sent. Please check your inbox."
            );
        } catch (err) {
            const messages = {
                "auth/invalid-email": "Please enter a valid email address.",
                "auth/too-many-requests":
                    "Too many attempts. Please try again later."
            };

            setError(
                messages[err.code] ||
                "Unable to send the reset email. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleGeneratePassword = () => {
        const newPassword = generateStrongPassword();
        setPassword(newPassword);
        setShowPassword(true);
        setCopied(false);
        setError("");
        setSuccess("");
    };

    const handleCopyPassword = async () => {
        try {
            await navigator.clipboard.writeText(password);
            setCopied(true);
        } catch {
            setError(
                "Unable to copy. Please select and copy the password manually."
            );
        }
    };

    return (
        <main className="auth-page">
            <Link to="/" className="auth-brand">
                <span>✦</span> Vyshu Arts Studio
            </Link>

            <section className="auth-card">
                <div className="auth-heading">
                    <span className="auth-eyebrow">
                        {isSignup ? "JOIN OUR CREATIVE SPACE" : "WELCOME BACK"}
                    </span>

                    <h1>
                        {isSignup ? "Create your " : "Welcome "}
                        <span>{isSignup ? "account." : "back."}</span>
                    </h1>

                    <p>
                        {isSignup
                            ? "Be part of a space where creativity connects people."
                            : "Sign in to continue your creative journey."}
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    {isSignup && (
                        <label>
                            Full name
                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                autoComplete="name"
                            />
                        </label>
                    )}

                    <label>
                        Email address
                        <input
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            autoComplete="email"
                        />
                    </label>

                    <label>
                        Password

                        <div className="password-input-wrapper">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    setCopied(false);
                                }}
                                required
                                minLength={6}
                                autoComplete={
                                    isSignup ? "new-password" : "current-password"
                                }
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </label>

                    {!isSignup && (
                        <div className="forgot-password-row">
                            <button
                                type="button"
                                className="forgot-password"
                                onClick={handleResetPassword}
                                disabled={loading}
                            >
                                Forgot Password?
                            </button>
                        </div>
                    )}

                    {isSignup && (
                        <div className="password-extra">
                            <div className="password-actions">
                                <button
                                    type="button"
                                    onClick={handleGeneratePassword}
                                    className="generate-password"
                                >
                                    ✨ Suggest Strong Password
                                </button>

                                {password && (
                                    <button
                                        type="button"
                                        onClick={handleCopyPassword}
                                        className="copy-password"
                                    >
                                        {copied ? "Copied!" : "Copy"}
                                    </button>
                                )}
                            </div>

                            {password && (
                                <div className="password-strength">
                                    <div className="strength-track">
                                        <span
                                            className={`strength-fill ${passwordStrength.toLowerCase()}`}
                                        />
                                    </div>

                                    <p>
                                        Password strength:{" "}
                                        <strong>{passwordStrength}</strong>
                                    </p>
                                </div>
                            )}
                        </div>
                    )}

                    {error && <p className="auth-error">{error}</p>}
                    {success && <p className="auth-success">{success}</p>}

                    <button
                        className="auth-submit"
                        type="submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Please wait..."
                            : isSignup
                                ? "Create Account"
                                : "Sign In"}
                    </button>
                </form>

                <div className="auth-divider">
                    <span />
                    <p>OR CONTINUE WITH</p>
                    <span />
                </div>

                <button
                    className="auth-google"
                    type="button"
                    onClick={handleGoogleLogin}
                    disabled={loading}
                >
                    <strong>G</strong>
                    Continue with Google
                </button>

                <p className="auth-switch">
                    {isSignup
                        ? "Already have an account?"
                        : "New to Vyshu Arts Studio?"}

                    <button
                        type="button"
                        onClick={() => {
                            setIsSignup(!isSignup);
                            setError("");
                            setSuccess("");
                            setPassword("");
                            setShowPassword(false);
                            setCopied(false);
                        }}
                    >
                        {isSignup ? "Sign In" : "Create Account"}
                    </button>
                </p>
            </section>

            <p className="auth-footer">
                Made with creativity & love · Vyshu Arts Studio
            </p>
        </main>
    );
}

export default Login;
