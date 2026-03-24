import React, { createContext, useContext, useState } from 'react';

const SoundContext = createContext();

export const SoundProvider = ({ children }) => {
    const [isMuted, setIsMuted] = useState(false);

    const playTone = (freq, type, duration) => {
        if (isMuted) return;
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);

        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.start();
        oscillator.stop(audioCtx.currentTime + duration);
    };

    const playCorrect = () => {
        playTone(600, 'sine', 0.1);
        setTimeout(() => playTone(900, 'sine', 0.2), 100);
    };

    const playIncorrect = () => {
        playTone(300, 'square', 0.1);
        setTimeout(() => playTone(200, 'square', 0.2), 100);
    };

    const playClick = () => {
        playTone(800, 'sine', 0.05);
    };

    const playSuccess = () => {
        const notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((note, i) => {
            setTimeout(() => playTone(note, 'sine', 0.3), i * 150);
        });
    };

    return (
        <SoundContext.Provider value={{ isMuted, setIsMuted, playCorrect, playIncorrect, playClick, playSuccess }}>
            {children}
        </SoundContext.Provider>
    );
};

export const useSound = () => useContext(SoundContext);
