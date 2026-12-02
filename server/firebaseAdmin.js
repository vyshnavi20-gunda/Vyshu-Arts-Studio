
import { getApp, getApps, initializeApp, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const requiredEnvVars = [
    "FIREBASE_PROJECT_ID",
    "FIREBASE_CLIENT_EMAIL",
    "FIREBASE_PRIVATE_KEY"
];

for (const key of requiredEnvVars) {
    if (!process.env[key]) {
        throw new Error(`Missing environment variable: ${key}`);
    }
}

const privateKey = process.env.FIREBASE_PRIVATE_KEY
    .replace(/\\+n/g, "\n")
    .replace(/\r\n/g, "\n")
    .trim();

const firebaseAdminApp = getApps().length
    ? getApp()
    : initializeApp({
        credential: cert({
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey
        })
    });

export const adminAuth = getAuth(firebaseAdminApp);
