import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSound } from '../context/SoundContext';
import { Layout, LogOut, User, Sun, Moon, Volume2, VolumeX } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { isMuted, setIsMuted } = useSound();
    const navigate = useNavigate();
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav>
            <Link to="/" className="logo">
                <Layout size={32} />
                <span>QuizMaster</span>
            </Link>
            <div className="nav-links">
                <NavLink to="/">Home</NavLink>
                {user && <NavLink to="/dashboard">Dashboard</NavLink>}
                {user && <NavLink to="/history">History</NavLink>}
                {user && <NavLink to="/profile">Profile</NavLink>}

                <button onClick={() => setIsMuted(!isMuted)} className="btn-outline" style={{ padding: '0.5rem', borderRadius: '50%', marginRight: '0.5rem' }}>
                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>

                <button onClick={toggleTheme} className="btn-outline" style={{ padding: '0.5rem', borderRadius: '50%', marginRight: '1rem' }}>
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                {user ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Link to="/profile" style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            background: 'var(--primary-gradient)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontWeight: 'bold',
                            textDecoration: 'none'
                        }}>
                            {user.fullName[0].toUpperCase()}
                        </Link>
                        <button onClick={logout} className="btn-primary" style={{ padding: '0.6rem 1.2rem' }}>Logout</button>
                    </div>
                ) : (
                    <>
                        <Link to="/login" className="btn-outline">Login</Link>
                        <Link to="/signup" className="btn-primary">Get Started</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
