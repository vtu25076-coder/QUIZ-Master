import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { quizData } from '../data/quizData';
import { ChevronRight, Award, BookOpen, Zap } from 'lucide-react';

const Home = () => {
    const categories = [...new Set(quizData.map(q => q.category))];

    return (
        <div className="animate-fade-in">
            <section className="hero" style={{ textAlign: 'center', padding: '4rem 0' }}>
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ fontSize: '3.5rem', marginBottom: '1rem' }}
                >
                    Test Your Knowledge, <span style={{ color: 'var(--primary)' }}>Earn Your Certificate</span>
                </motion.h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto 2rem' }}>
                    Challenge yourself with our curated quizzes across various technologies.
                    Pass the test and receive a professional PDF certificate instantly.
                </p>
                <Link to="/signup" className="btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
                    Start Quiz Now
                </Link>
            </section>

            <section className="categories" style={{ marginTop: '4rem' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Explore Categories</h2>
                <div className="category-grid">
                    {categories.map((cat, index) => (
                        <motion.div
                            key={cat}
                            className="glass-card category-card"
                            whileHover={{ scale: 1.05 }}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div style={{ color: 'var(--primary)', marginBottom: '1rem' }}>
                                {cat === 'Web Development' && <Zap size={40} />}
                                {cat === 'Java' && <BookOpen size={40} />}
                                {cat === 'Python' && <Award size={40} />}
                            </div>
                            <h3>{cat}</h3>
                            <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0 1.5rem' }}>
                                Master {cat} with our specialized assessments.
                            </p>
                            <Link to={`/login`} className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                View Quizzes <ChevronRight size={16} />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
