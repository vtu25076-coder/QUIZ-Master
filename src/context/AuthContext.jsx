import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../firebase/config';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from 'firebase/auth';
import {
    doc,
    setDoc,
    getDoc,
    updateDoc,
    collection,
    query,
    orderBy,
    limit,
    getDocs,
    addDoc,
    where
} from 'firebase/firestore';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
                if (userDoc.exists()) {
                    setUser({ uid: firebaseUser.uid, ...userDoc.data() });
                }
            } else {
                setUser(null);
            }
            setLoading(false);
        });
        return unsubscribe;
    }, []);

    const signup = async (fullName, email, password) => {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const userData = { fullName, email, totalPoints: 0, quizCount: 0, badges: [] }; // Initialize badges
        await setDoc(doc(db, 'users', userCredential.user.uid), userData);
        setUser({ uid: userCredential.user.uid, ...userData });
    };

    const login = async (email, password) => {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
        if (userDoc.exists()) {
            setUser({ uid: userCredential.user.uid, ...userDoc.data() });
        }
    };

    const logout = async () => {
        await signOut(auth);
        setUser(null);
    };

    const checkAndAwardBadges = (updatedUser, latestAttempt) => {
        const newBadges = [...(updatedUser.badges || [])];
        let changed = false;

        // Badge: First Blood (First Quiz)
        if (updatedUser.quizCount === 1 && !newBadges.includes('first_quiz')) {
            newBadges.push('first_quiz');
            changed = true;
        }

        // Badge: Centurion (Score 100%)
        if (latestAttempt.score === 100 && !newBadges.includes('perfect_score')) {
            newBadges.push('perfect_score');
            changed = true;
        }

        // Badge: Master (Total points > 200)
        if (updatedUser.totalPoints >= 200 && !newBadges.includes('quiz_master')) {
            newBadges.push('quiz_master');
            changed = true;
        }

        return changed ? newBadges : null;
    };

    const updateProfile = async (data) => {
        if (!user) return;
        const userRef = doc(db, 'users', user.uid);
        await updateDoc(userRef, data);
        setUser(prev => ({ ...prev, ...data }));
    };

    const updateAttempts = async (attempt) => {
        if (!user) return;

        try {
            const attemptWithUser = {
                ...attempt,
                userId: user.uid,
                userName: user.fullName,
                timestamp: new Date().toISOString()
            };
            await addDoc(collection(db, 'quiz_attempts'), attemptWithUser);

            const userRef = doc(db, 'users', user.uid);
            const newTotalPoints = (user.totalPoints || 0) + attempt.score;
            const newQuizCount = (user.quizCount || 0) + 1;

            const interimUser = { ...user, totalPoints: newTotalPoints, quizCount: newQuizCount };
            const earnedBadges = checkAndAwardBadges(interimUser, attempt);

            const updates = {
                totalPoints: newTotalPoints,
                quizCount: newQuizCount,
                lastAttempt: attempt.quizTitle
            };

            if (earnedBadges) {
                updates.badges = earnedBadges;
                interimUser.badges = earnedBadges;
            }

            await updateDoc(userRef, updates);
            setUser(interimUser);

            return earnedBadges; // Return so UI can show alert
        } catch (error) {
            console.error("Error updating attempt:", error);
        }
    };

    const getUserHistory = async () => {
        if (!user) return [];
        const q = query(
            collection(db, 'quiz_attempts'),
            where('userId', '==', user.uid),
            orderBy('timestamp', 'desc')
        );
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    };

    const getLeaderboard = async () => {
        const q = query(
            collection(db, 'users'),
            orderBy('totalPoints', 'desc'),
            limit(10) // Get top 10 users
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    };

    const getAllUsers = async () => {
        const q = query(collection(db, 'users'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    };

    return (
        <AuthContext.Provider value={{ user, loading, signup, login, logout, updateAttempts, getLeaderboard, getUserHistory, updateProfile }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
