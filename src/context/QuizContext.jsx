import React, { createContext, useContext, useState } from 'react';
import { quizData } from '../data/quizData';

const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
    const [currentQuiz, setCurrentQuiz] = useState(null);
    const [answers, setAnswers] = useState({});
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);

    const startQuiz = (quizId) => {
        const quiz = quizData.find((q) => q.id === quizId);
        if (quiz) {
            setCurrentQuiz(quiz);
            setAnswers({});
            setScore(0);
            setIsFinished(false);
        }
    };

    const submitAnswer = (questionId, answer) => {
        setAnswers((prev) => ({ ...prev, [questionId]: answer }));
    };

    const calculateScore = () => {
        if (!currentQuiz) return 0;

        let totalScore = 0;
        currentQuiz.questions.forEach((q) => {
            if (answers[q.id] === q.correctAnswer) {
                totalScore += 1;
            }
        });

        const finalScore = (totalScore / currentQuiz.questionsCount) * 100;
        setScore(finalScore);
        setIsFinished(true);
        return finalScore;
    };

    const resetQuiz = () => {
        setCurrentQuiz(null);
        setAnswers({});
        setScore(0);
        setIsFinished(false);
    };

    return (
        <QuizContext.Provider value={{
            currentQuiz,
            answers,
            score,
            isFinished,
            startQuiz,
            submitAnswer,
            calculateScore,
            resetQuiz
        }}>
            {children}
        </QuizContext.Provider>
    );
};

export const useQuiz = () => useContext(QuizContext);
