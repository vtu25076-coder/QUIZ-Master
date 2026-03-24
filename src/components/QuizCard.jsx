import React from 'react';
import { motion } from 'framer-motion';
import { Award, Clock, BookOpen, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const QuizCard = ({ quiz, onStart }) => {
    return (
        <motion.div
            className="glass-card"
            whileHover={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <span style={{
                    background: 'rgba(99, 102, 241, 0.1)',
                    color: 'var(--primary)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '2rem',
                    fontSize: '0.8rem',
                    fontWeight: '600'
                }}>
                    {quiz.category}
                </span>
                <span style={{
                    color: quiz.difficulty === 'Beginner' ? 'var(--success)' : 'var(--secondary)',
                    fontSize: '0.8rem',
                    fontWeight: '600'
                }}>
                    {quiz.difficulty}
                </span>
            </div>
            <h3 style={{ marginBottom: '1rem' }}>{quiz.title}</h3>
            <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <BookOpen size={16} />
                    <span>{quiz.questionsCount} Questions</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Clock size={16} />
                    <span>{quiz.questionsCount * 2} Mins</span>
                </div>
            </div>
            <Link to={`/quiz/${quiz.id}`} className="btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                Start Quiz <ChevronRight size={18} />
            </Link>
        </motion.div>
    );
};

export default QuizCard;
