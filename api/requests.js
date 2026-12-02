
import { saveArtRequest } from "../server/database.js";
import { adminAuth } from "../server/firebaseAdmin.js";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }

    // Verify Firebase authentication
    const authHeader = req.headers.authorization || "";

    if (!authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            error: "Please log in to submit an artwork request."
        });
    }

    let decodedToken;

    try {
        const idToken = authHeader.slice(7);
        decodedToken = await adminAuth.verifyIdToken(idToken);
    } catch (error) {
        console.error("Firebase token verification failed:", error);

        return res.status(401).json({
            error: "Your login session is invalid or expired. Please log in again."
        });
    }

    const {
        name,
        email,
        artwork,
        budget,
        message
    } = req.body || {};

    const fields = {
        name,
        email,
        artwork,
        budget,
        message
    };

    for (const value of Object.values(fields)) {
        if (typeof value !== "string" || !value.trim()) {
            return res.status(400).json({
                error: "Please fill in all details."
            });
        }
    }

    const clean = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        artwork: artwork.trim(),
        budget: budget.trim(),
        message: message.trim()
    };

    if (
        clean.name.length > 100 ||
        clean.email.length > 254 ||
        clean.artwork.length > 100 ||
        clean.budget.length > 30 ||
        clean.message.length > 2000
    ) {
        return res.status(400).json({
            error: "One or more fields exceed the allowed length."
        });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(clean.email)) {
        return res.status(400).json({
            error: "Please enter a valid email."
        });
    }

    try {
        const savedRequest = await saveArtRequest(clean);

        try {
            await resend.emails.send({
                from: "Vyshu Arts Studio <onboarding@resend.dev>",
                to: ["vyshnavigupta20@gmail.com"],
                subject: "New Artwork Request Received!",
                html: `
                    <h2>New Artwork Request 🎨</h2>
                    <p><strong>Name:</strong> ${escapeHtml(clean.name)}</p>
                    <p><strong>Email:</strong> ${escapeHtml(clean.email)}</p>
                    <p><strong>Artwork:</strong> ${escapeHtml(clean.artwork)}</p>
                    <p><strong>Budget:</strong> ${escapeHtml(clean.budget)}</p>
                    <p><strong>Message:</strong> ${escapeHtml(clean.message)}</p>
                    <p>Log in to your studio dashboard to review this request.</p>
                `
            });

            console.log("Email notification sent successfully.");
        } catch (emailError) {
            console.error("Email notification failed:", emailError);
        }

        return res.status(201).json({
            success: true,
            message: "Your artwork request was submitted!",
            requestId: savedRequest[0]?.id
        });

    } catch (error) {
        console.error("Artwork request error:", error);

        return res.status(500).json({
            error: "Unable to save your request. Please try again."
        });
    }
}

function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}
