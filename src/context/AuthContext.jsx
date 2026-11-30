
import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import {
    onAuthStateChanged,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    updateProfile,
    linkWithCredential,
    EmailAuthProvider,
    sendEmailVerification,
    sendPasswordResetEmail
} from "firebase/auth";

import { auth, googleProvider } from "../firebase/firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const signup = async (name, email, password) => {
        const result = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        await updateProfile(result.user, {
            displayName: name
        });

        await sendEmailVerification(result.user);

        return result.user;
    };

    const login = (email, password) =>
        signInWithEmailAndPassword(auth, email, password);

    const loginWithGoogle = () =>
        signInWithPopup(auth, googleProvider);

    const resetPassword = async (email) => {
        return sendPasswordResetEmail(auth, email);
    };

    const setPassword = async (password) => {
        const currentUser = auth.currentUser;

        if (!currentUser) {
            throw new Error("Please log in first.");
        }

        if (!currentUser.email) {
            throw new Error("Your account does not have an email address.");
        }

        const credential = EmailAuthProvider.credential(
            currentUser.email,
            password
        );

        return linkWithCredential(currentUser, credential);
    };

    const logout = () => signOut(auth);

    const value = {
        user,
        loading,
        signup,
        login,
        loginWithGoogle,
        resetPassword,
        setPassword,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
