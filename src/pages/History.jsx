import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Clock, CheckCircle, XCircle, ChevronLeft, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Skeleton from '../components/Skeleton';

const History = () => {
    const { getUserHistory } = useAuth();
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const data = await getUserHistory();
                setHistory(data);
            } catch (error) {
                console.error("Error fetching history:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, [getUserHistory]);

    if (loading) {
        return (
            <div className="animate-fade-in">
                <header style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Skeleton width="40px" height="40px" borderRadius="50%" />
                    <div>
                        <Skeleton width="200px" height="30px" marginBottom="0.5rem" />
                        <Skeleton width="300px" height="15px" />
                    </div>
                </header>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {[1, 2, 3, 4, 5].map(i => (
                        <Skeleton key={i} height="80px" borderRadius="1rem" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <button onClick={() => navigate('/dashboard')} className="btn-outline" style={{ padding: '0.6rem', borderRadius: '50%' }}>
                    <ChevronLeft size={20} />
                </button>
                <div>
                    <h1>Quiz <span style={{ color: 'var(--primary)' }}>History</span></h1>
                    <p style={{ color: 'var(--text-muted)' }}>Review your past scores and performance.</p>
                </div>
            </header>

            {history.length === 0 ? (
                <div className="glass-card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                    <Clock size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
                    <h3>No history found</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>You haven't taken any quizzes yet.</p>
                    <button className="btn-primary" onClick={() => navigate('/dashboard')}>Take Your First Quiz</button>
                </div>
            ) : (
                <div className="history-list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {history.map((attempt) => (
                        <motion.div
                            key={attempt.id}
                            className="glass-card"
                            whileHover={{ scale: 1.01 }}
                            style={{
                                padding: '1.5rem',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                gap: '1rem'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <div style={{
                                    background: attempt.score >= 70 ? 'var(--success-bg)' : 'var(--error-bg)',
                                    padding: '0.8rem',
                                    borderRadius: '12px',
                                    color: attempt.score >= 70 ? 'var(--success)' : 'var(--error)'
                                }}>
                                    {attempt.score >= 70 ? <CheckCircle size={24} /> : <XCircle size={24} />}
                                </div>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{attempt.quizTitle}</h3>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.3rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                        <Calendar size={14} />
                                        <span>{new Date(attempt.timestamp).toLocaleDateString()} at {new Date(attempt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                    </div>
                                </div>
                            </div>

                            <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '2rem' }}>
                                <div style={{ textAlign: 'center' }}>
                                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Score</p>
                                    <p style={{ margin: 0, fontSize: '1.2rem', fontWeight: 'bold', color: attempt.score >= 70 ? 'var(--success)' : 'var(--error)' }}>
                                        {attempt.score.toFixed(0)}%
                                    </p>
                                </div>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    {attempt.score >= 70 && (
                                        <span style={{
                                            background: 'rgba(52, 211, 153, 0.1)',
                                            color: 'var(--success)',
                                            padding: '0.3rem 0.6rem',
                                            borderRadius: '6px',
                                            fontSize: '0.75rem',
                                            fontWeight: '600'
                                        }}>
                                            CERTIFIED
                                        </span>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default History;
