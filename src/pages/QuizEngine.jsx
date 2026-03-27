import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';
import { useAuth } from '../context/AuthContext';
import { useSound } from '../context/SoundContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, CheckCircle, XCircle, Award, Download, RefreshCw, Home, Clock } from 'lucide-react';
import jsPDF from 'jspdf';

const QuizEngine = () => {
    const { quizId } = useParams();
    const navigate = useNavigate();
    const { user, updateAttempts } = useAuth();
    const { currentQuiz, startQuiz, submitAnswer, calculateScore, answers, score, isFinished, resetQuiz } = useQuiz();
    const { playClick, playSuccess } = useSound();

    const [currentIdx, setCurrentIdx] = useState(0);
    const [timeLeft, setTimeLeft] = useState(0);
    const [showReview, setShowReview] = useState(false);
    const [earnedNewBadges, setEarnedNewBadges] = useState([]);

    useEffect(() => {
        startQuiz(quizId);
        return () => resetQuiz();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [quizId]);

    useEffect(() => {
        if (currentQuiz) {
            setTimeLeft(currentQuiz.questionsCount * 60); // 1 minute per question
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentQuiz]);

    const handleFinish = async () => {
        const finalScore = calculateScore();
        const attempt = {
            quizId: currentQuiz.id,
            quizTitle: currentQuiz.title,
            date: new Date().toISOString(),
            score: finalScore,
            totalQuestions: currentQuiz.questionsCount
        };

        if (finalScore >= 70) {
            playSuccess();
        }

        const earnedBadges = await updateAttempts(attempt);
        if (earnedBadges && earnedBadges.length > 0) {
            // New badges earned!
            setEarnedNewBadges(earnedBadges);
            setTimeout(() => setEarnedNewBadges([]), 5000); // Hide after 5 seconds
        }
    };

    useEffect(() => {
        if (timeLeft > 0 && !isFinished) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else if (timeLeft === 0 && !isFinished && currentQuiz) {
            handleFinish();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [timeLeft, isFinished, currentQuiz]);

    if (!currentQuiz) return <div style={{ textAlign: 'center', padding: '4rem' }}>Loading Quiz...</div>;

    const currentQuestion = currentQuiz.questions[currentIdx];
    const progress = ((currentIdx + 1) / currentQuiz.questionsCount) * 100;

    const handleNext = () => {
        if (currentIdx < currentQuiz.questionsCount - 1) {
            setCurrentIdx(currentIdx + 1);
        }
    };

    const handlePrev = () => {
        if (currentIdx > 0) {
            setCurrentIdx(currentIdx - 1);
        }
    };

    const generatePDF = () => {
        const doc = new jsPDF({
            orientation: 'landscape',
            unit: 'mm',
            format: 'a4'
        });

        // Dark background for professional look
        doc.setFillColor(15, 23, 42); // Same as --bg
        doc.rect(0, 0, 297, 210, 'F');

        // Border
        doc.setDrawColor(99, 102, 241); // Same as --primary
        doc.setLineWidth(2);
        doc.rect(10, 10, 277, 190);

        // Banner
        doc.setFillColor(30, 41, 59); // Same as --surface
        doc.rect(12, 12, 273, 40, 'F');

        // Title
        doc.setTextColor(255, 255, 255);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(40);
        doc.text('CERTIFICATE OF ACHIEVEMENT', 148.5, 38, { align: 'center' });

        // Body
        doc.setFontSize(18);
        doc.setFont('helvetica', 'normal');
        doc.text('This is to certify that', 148.5, 75, { align: 'center' });

        doc.setFontSize(32);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(99, 102, 241);
        doc.text(user?.fullName.toUpperCase(), 148.5, 95, { align: 'center' });

        doc.setTextColor(255, 255, 255);
        doc.setFontSize(18);
        doc.setFont('helvetica', 'normal');
        doc.text('has successfully completed the assessment', 148.5, 115, { align: 'center' });

        doc.setFontSize(24);
        doc.setFont('helvetica', 'bold');
        doc.text(currentQuiz.title, 148.5, 130, { align: 'center' });

        doc.setFontSize(16);
        doc.setFont('helvetica', 'normal');
        const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        doc.text(`Completed on: ${dateStr}`, 148.5, 145, { align: 'center' });
        doc.text(`Score: ${score.toFixed(1)}%`, 148.5, 155, { align: 'center' });

        // Badge
        doc.setDrawColor(244, 63, 94); // --secondary
        doc.setLineWidth(1);
        doc.circle(148.5, 180, 15);
        doc.setFontSize(10);
        doc.text('CERTIFIED', 148.5, 182, { align: 'center' });

        // Footer
        doc.setFontSize(10);
        doc.setTextColor(148, 163, 184); // --text-muted
        doc.text('Generated by QuizMaster Online Assessment Engine', 148.5, 195, { align: 'center' });

        doc.save(`${user?.fullName}_${currentQuiz.title}_Certificate.pdf`);
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    if (isFinished) {
        if (showReview) {
            return (
                <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '2rem auto' }}>
                    <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>Review Answers</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {currentQuiz.questions.map((q, idx) => {
                            const userAnswer = answers[q.id];
                            const isCorrect = userAnswer === q.correctAnswer;
                            return (
                                <div key={idx} className="glass-card" style={{
                                    borderLeft: `6px solid ${isCorrect ? 'var(--success)' : 'var(--error)'}`,
                                    padding: '1.5rem'
                                }}>
                                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
                                        {idx + 1}. {q.question}
                                    </h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                        <div style={{ color: isCorrect ? 'var(--success)' : 'var(--error)', fontWeight: '600' }}>
                                            Your Answer: {userAnswer || 'Not answered'}
                                        </div>
                                        {!isCorrect && (
                                            <div style={{ color: 'var(--success)', fontWeight: '600' }}>
                                                Correct Answer: {q.correctAnswer}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                        <button onClick={() => navigate('/dashboard')} className="btn-primary">
                            Back to Dashboard
                        </button>
                    </div>
                </div>
            );
        }

        const passed = score >= 70;
        return (
            <div className="animate-fade-in" style={{ maxWidth: '700px', margin: '2rem auto', textAlign: 'center' }}>
                <motion.div
                    className="glass-card"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                >
                    {passed ? (
                        <div style={{ color: 'var(--success)' }}>
                            <Award size={80} style={{ marginBottom: '1rem' }} />
                            <h2 style={{ fontSize: '2.5rem' }}>Congratulations!</h2>
                            <p style={{ color: 'var(--text)', fontSize: '1.2rem', marginBottom: '1.5rem' }}>
                                You have passed the <strong>{currentQuiz.title}</strong> quiz with a score of <strong>{score.toFixed(1)}%</strong>.
                            </p>
                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                                <button onClick={generatePDF} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Download size={20} /> Download Certificate
                                </button>
                                <button onClick={() => setShowReview(true)} className="btn-outline">
                                    Review Answers
                                </button>
                                <button onClick={() => navigate('/dashboard')} className="btn-outline">
                                    Dashboard
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div style={{ color: 'var(--error)' }}>
                            <XCircle size={80} style={{ marginBottom: '1rem' }} />
                            <h2 style={{ fontSize: '2.5rem' }}>Assessment Failed</h2>
                            <p style={{ color: 'var(--text)', fontSize: '1.2rem', marginBottom: '1.5rem' }}>
                                You scored <strong>{score.toFixed(1)}%</strong>. You need at least <strong>70%</strong> to earn a certificate.
                            </p>
                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                                <button onClick={() => { resetQuiz(); startQuiz(quizId); setCurrentIdx(0); }} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <RefreshCw size={20} /> Try Again
                                </button>
                                <button onClick={() => setShowReview(true)} className="btn-outline">
                                    Review Answers
                                </button>
                                <button onClick={() => navigate('/dashboard')} className="btn-outline">
                                    Back to Dashboard
                                </button>
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>
        );
    }

    return (
        <div className="quiz-engine animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
            <AnimatePresence>
                {earnedNewBadges.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -50 }}
                        style={{
                            position: 'fixed', top: '20px', left: '50%', transform: 'translateX(-50%)', zIndex: 1000,
                            background: 'var(--surface)', border: '1px solid var(--secondary)',
                            borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 0 30px rgba(244, 63, 94, 0.4)',
                            minWidth: '300px', textAlign: 'center'
                        }}
                    >
                        <h4 style={{ color: 'var(--secondary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '1.2rem' }}>
                            <Award size={24} /> New Badges Unlocked!
                        </h4>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
                            {earnedNewBadges.map(b => (
                                <div key={b} style={{ background: 'rgba(255,255,255,0.05)', padding: '0.8rem 1rem', borderRadius: '0.5rem', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    {b === 'first_quiz' ? '🔥 First Blood' : b === 'perfect_score' ? '🎯 Centurion' : '👑 Quiz Master'}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <h2 style={{ fontSize: '1.2rem' }}>{currentQuiz.title}</h2>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Question {currentIdx + 1} of {currentQuiz.questionsCount}</span>
                </div>
                <div style={{
                    background: timeLeft < 30 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(99, 102, 241, 0.2)',
                    color: timeLeft < 30 ? 'var(--error)' : 'var(--primary)',
                    padding: '0.5rem 1rem',
                    borderRadius: '0.5rem',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}>
                    <Clock size={18} />
                    {formatTime(timeLeft)}
                </div>
            </div>

            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', marginBottom: '2rem', overflow: 'hidden' }}>
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    style={{ height: '100%', background: 'var(--primary)', boxShadow: '0 0 10px var(--primary)' }}
                />
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentIdx}
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -50, opacity: 0 }}
                    className="glass-card"
                    style={{ padding: '3rem' }}
                >
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>{currentQuestion.question}</h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {currentQuestion.options.map((option, idx) => (
                            <button
                                key={idx}
                                onClick={() => {
                                    playClick();
                                    submitAnswer(currentQuestion.id, option);
                                }}
                                style={{
                                    textAlign: 'left',
                                    padding: '1.2rem',
                                    borderRadius: '1rem',
                                    background: answers[currentQuestion.id] === option ? 'rgba(99, 102, 241, 0.2)' : 'rgba(0,0,0,0.1)',
                                    border: `2px solid ${answers[currentQuestion.id] === option ? 'var(--primary)' : 'transparent'}`,
                                    color: answers[currentQuestion.id] === option ? 'var(--text)' : 'var(--text-muted)',
                                    fontSize: '1rem',
                                    fontWeight: answers[currentQuestion.id] === option ? '600' : '400',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{
                                        width: '30px',
                                        height: '30px',
                                        borderRadius: '50%',
                                        border: '1px solid currentColor',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '0.8rem'
                                    }}>
                                        {String.fromCharCode(65 + idx)}
                                    </div>
                                    {option}
                                </div>
                            </button>
                        ))}
                    </div>
                </motion.div>
            </AnimatePresence>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                <button
                    onClick={handlePrev}
                    disabled={currentIdx === 0}
                    className="btn-outline"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: currentIdx === 0 ? 0.3 : 1 }}
                >
                    <ChevronLeft size={20} /> Previous
                </button>

                {currentIdx === currentQuiz.questionsCount - 1 ? (
                    <button
                        onClick={handleFinish}
                        className="btn-primary"
                        style={{ minWidth: '150px', background: 'var(--success)' }}
                    >
                        Finish Quiz
                    </button>
                ) : (
                    <button
                        onClick={handleNext}
                        className="btn-primary"
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                        Next <ChevronRight size={20} />
                    </button>
                )}
            </div>
        </div>
    );
};

export default QuizEngine;
