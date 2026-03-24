import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { quizData } from '../data/quizData';
import QuizCard from '../components/QuizCard';
import { Award, CheckCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import Skeleton from '../components/Skeleton';

const Dashboard = () => {
    const { user, getLeaderboard, getUserHistory } = useAuth();
    const navigate = useNavigate();
    const [leaders, setLeaders] = useState([]);
    const [recentHistory, setRecentHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('All');

    const badges = [
        { id: 'first_quiz', icon: '🔥' },
        { id: 'perfect_score', icon: '🎯' },
        { id: 'quiz_master', icon: '👑' }
    ];

    const categories = ['All', ...new Set(quizData.map(q => q.category))];
    const filteredQuizzes = selectedCategory === 'All'
        ? quizData
        : quizData.filter(q => q.category === selectedCategory);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [leaderData, historyData] = await Promise.all([
                    getLeaderboard(),
                    getUserHistory()
                ]);
                setLeaders(leaderData);
                setRecentHistory(historyData);
            } catch (error) {
                console.error("Error fetching dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [getLeaderboard, getUserHistory]);

    if (loading) {
        return (
            <div className="animate-fade-in">
                <header style={{ marginBottom: '3rem' }}>
                    <Skeleton width="300px" height="40px" marginBottom="1rem" />
                    <Skeleton width="500px" height="20px" />
                </header>

                <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
                    <Skeleton height="120px" borderRadius="1rem" />
                    <Skeleton height="120px" borderRadius="1rem" />
                    <Skeleton height="120px" borderRadius="1rem" />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    <Skeleton height="300px" borderRadius="1rem" />
                    <Skeleton height="300px" borderRadius="1rem" />
                </div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
                <div>
                    <h1>Welcome back, <span style={{ color: 'var(--primary)' }}>{user?.fullName}</span>!</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Here's an overview of your progress and available quizzes.</p>
                </div>
                <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'var(--primary-gradient)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: 'white',
                    boxShadow: '0 0 20px var(--primary-low-op)'
                }}>
                    {user?.fullName?.[0]?.toUpperCase() || 'U'}
                </div>
            </header>

            {user?.badges?.length > 0 && (
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
                    {badges.map(b => (
                        user.badges.includes(b.id) && (
                            <div key={b.id} className="glass-card" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: '2rem' }}>
                                <span style={{ fontSize: '1.2rem' }}>{b.icon}</span>
                                <span style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-muted)' }}>
                                    {b.id === 'first_quiz' ? 'First Blood' : b.id === 'perfect_score' ? 'Centurion' : 'Quiz Master'}
                                </span>
                            </div>
                        )
                    ))}
                </div>
            )}

            <section className="stats-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.5rem',
                marginBottom: '4rem'
            }}>
                <div className="glass-card" style={{ textAlign: 'center', padding: '1.5rem' }}>
                    <Clock size={32} color="var(--primary)" style={{ marginBottom: '0.5rem' }} />
                    <h2 style={{ fontSize: '1.5rem' }}>{user?.quizCount || 0}</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Quizzes Attempted</p>
                </div>
                <div className="glass-card" style={{ textAlign: 'center', padding: '1.5rem' }}>
                    <CheckCircle size={32} color="var(--success)" style={{ marginBottom: '0.5rem' }} />
                    <h2 style={{ fontSize: '1.5rem' }}>{user?.totalPoints || 0}</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Total Points Earned</p>
                </div>
                <div className="glass-card" style={{ textAlign: 'center', padding: '1.5rem' }}>
                    <Award size={32} color="var(--secondary)" style={{ marginBottom: '0.5rem' }} />
                    <h2 style={{ fontSize: '1.5rem' }}>{user?.lastAttempt || 'None'}</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Last Quiz Attempted</p>
                </div>
            </section>

            <section className="available-quizzes">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <h2>Available Quizzes</h2>
                    <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={selectedCategory === cat ? 'btn-primary' : 'btn-outline'}
                                style={{
                                    padding: '0.4rem 1rem',
                                    fontSize: '0.85rem',
                                    borderRadius: '2rem',
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
                <motion.div
                    layout
                    className="category-grid"
                >
                    {filteredQuizzes.map((quiz) => (
                        <QuizCard key={quiz.id} quiz={quiz} />
                    ))}
                </motion.div>
            </section>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '4rem' }}>
                {recentHistory.length > 0 && (
                    <section className="recent-activity">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h2>Recent Activity</h2>
                            <button className="btn-outline" onClick={() => navigate('/history')} style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>
                                View All
                            </button>
                        </div>
                        <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                        <th style={{ padding: '1rem' }}>Quiz</th>
                                        <th style={{ padding: '1rem' }}>Score</th>
                                        <th style={{ padding: '1rem' }}>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentHistory.slice(0, 5).map((attempt, idx) => (
                                        <tr key={idx} style={{ borderBottom: idx === 4 || idx === recentHistory.length - 1 ? 'none' : '1px solid var(--border)' }}>
                                            <td style={{ padding: '1rem' }}>{attempt.quizTitle}</td>
                                            <td style={{ padding: '1rem', fontWeight: 'bold' }}>{attempt.score.toFixed(0)}%</td>
                                            <td style={{ padding: '1rem' }}>
                                                <span style={{
                                                    color: attempt.score >= 70 ? 'var(--success)' : 'var(--error)',
                                                    fontSize: '0.8rem',
                                                    fontWeight: '600'
                                                }}>
                                                    {attempt.score >= 70 ? 'Pass' : 'Fail'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}

                <section className="leaderboard">
                    <h2 style={{ marginBottom: '2rem' }}>Leaderboard 🏆</h2>
                    <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                    <th style={{ padding: '1rem' }}>Rank</th>
                                    <th style={{ padding: '1rem' }}>Student</th>
                                    <th style={{ padding: '1rem' }}>Avg Score</th>
                                </tr>
                            </thead>
                            <tbody>
                                {leaders.map((entry, idx) => (
                                    <tr key={idx} style={{ borderBottom: idx === 9 || idx === leaders.length - 1 ? 'none' : '1px solid var(--border)' }}>
                                        <td style={{ padding: '1rem' }}>
                                            {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                                        </td>
                                        <td style={{ padding: '1rem' }}>{entry.fullName}</td>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>{entry.totalPoints || 0} pts</td>
                                    </tr>
                                ))}
                                {leaders.length === 0 && (
                                    <tr>
                                        <td colSpan="3" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                                            No leaderboard data available.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Dashboard;
